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
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Ionicons } from "@expo/vector-icons";
import { Separator } from "@/shared/components/Separator";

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
		<ScreenContainer scrollable avoidKeyboard>
			<View style={{ gap: 20, paddingVertical: 8 }}>
				<View style={{ gap: 8 }}>
					<View
						style={{
							backgroundColor: colors.primary,
							borderRadius: 14,
							padding: 8,
							width: 40,
							height: 40,
							alignItems: "center",
							justifyContent: "center",
							marginBottom: 4,
						}}
					>
						<Ionicons name="home-outline" size={22} color={colors.white} />
					</View>

					<AppText variant="title">Crie seu espaço</AppText>

					<AppText variant="caption" color={colors.textSecondary}>
						Reúna pessoas e compartilhe suas listas em um só lugar.
					</AppText>
				</View>

				<View style={{ gap: 12 }}>
					<Controller
						control={control}
						name="name"
						render={({ field: { onChange, onBlur, value }, fieldState: { error: fieldError } }) => (
							<Input
								label="Nome do Espaço"
								placeholder="Informe o nome desejado para o espaço"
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

					<AppText variant="small" color={colors.textSecondary} style={{ textAlign: "center" }} >
						Depois você convida o pessoal por código ou link.
					</AppText>
				</View>

				<Separator text="ou" />

				<View style={{ gap: 12 }}>
					<Controller
						control={control}
						name="inviteCode"
						render={({ field: { onChange, onBlur, value }, fieldState: { error: inviteError } }) => (
							<Input
								label="Já tem um convite?"
								placeholder="Digite o código, ex.: KX7-92M"
								onChangeText={(text) => onChange(text.toUpperCase())}
								onBlur={onBlur}
								value={value}
								error={inviteError?.message}
								autoCapitalize="characters"
								autoCorrect={false}
							/>
						)}
					/>

					<Button
						title="Entrar em um espaço"
						accessibilityLabel="Entrar em um espaço"
						variant="outline"
						onPress={handleJoin}
						loading={isJoining}
						disabled={ isJoining}
					/>
				</View>
			</View>
		</ScreenContainer>
	);
}