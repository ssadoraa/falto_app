import { Controller, useForm } from "react-hook-form";
import { SpaceFormData, spaceSchema } from "../schemas/spaceSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateSpace } from "../hooks/useCreateSpace";
import { Text, View } from "react-native";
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
		<View>
			
			<AppText variant="title">
				Crie seu espaço
			</AppText>
			
			<AppText variant="subtitle" color={colors.textSecondary}>
				Reúna pessoas e compartilhe suas listas em um só lugar.
			</AppText>

			<Controller
				control={control}
				name="name"
				render={({ field: { onChange, onBlur, value}, fieldState: { error }}) => (
					<Input
						label="Nome do Espaço"
						placeholder="Informe o nome desejado para o espaço"
						onChangeText={onChange}
						onBlur={onBlur}
						value={value}
						error={error?.message}
					/>
				)}
			/>

			{error && <Text>{error}</Text>}

			<Button 
				title="Criar espaço"
				onPress={handleCreate}
				loading={isLoading}
			/>
		</View>
	)
}