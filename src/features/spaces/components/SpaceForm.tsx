import { Controller, useForm } from "react-hook-form";
import { SpaceFormData, spaceSchema } from "../schemas/spaceSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateSpace } from "../hooks/useCreateSpace";
import { View } from "react-native";
import { AppText } from "@/shared/components/AppText";
import { colors } from "@/theme";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { useRouter } from "expo-router";

export function SpaceForm() {
	const router = useRouter()
	
	const { control, handleSubmit, reset } = useForm<SpaceFormData>({
		resolver: zodResolver(spaceSchema),
		defaultValues: {
			name: ""
		},
		mode: "onBlur",
	});

	const { create: createSpace, isLoading, error } = useCreateSpace();

	const onSubmit = async (data: SpaceFormData) => {
		const space = await createSpace(data);

		if (space) {
			reset();

			router.push({
				pathname: "/spaces/[spaceId]",
				params: { spaceId: space.id },
			});
		}
	};

	const handleCreate = () => {
		handleSubmit(onSubmit)();
	};

	return (
		<View style={{ gap: 8 }}>
			<AppText variant="sectionTitle">
				Crie seu espaço
			</AppText>

			<Controller
				control={control}
				name="name"
				render={({ field: { onChange, onBlur, value }, fieldState: { error: fieldError } }) => (
					<Input
						label="Nome do Espaço"
						placeholder="Minha casa"
						onChangeText={onChange}
						onBlur={onBlur}
						value={value}
						error={fieldError?.message}
						returnKeyType="done"
						onSubmitEditing={handleCreate}
					/>
				)}
			/>

			{error && (<AppText variant="caption" color={colors.error}>{error}</AppText>)}

			<Button
				title="Criar espaço"
				accessibilityLabel="Criar espaço"
				onPress={handleCreate}
				loading={isLoading}
			/>
		</View>
	);
}