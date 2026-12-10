import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterFormData } from "../schemas/registerSchema"
import { TouchableOpacity, View } from "react-native";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { useRegister } from "../hooks/useRegister";
import { AppText } from "@/shared/components/AppText";
import { colors } from "@/theme";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/shared/components/ScreenContainer";

export function RegisterForm() {
	const router = useRouter();
	const { control, handleSubmit } = useForm<RegisterFormData>({
		resolver: zodResolver(registerSchema),
		defaultValues: {
			full_name: "",
			email: "",
			password: "",
			confirmPassword: ""
		},
		mode: "onBlur"
	});

	const { register: registerUser, isLoading, error } = useRegister();

	const onSubmit = async (data: RegisterFormData) => {
		await registerUser(data);
	} 

	const handleRegister = () => {
		handleSubmit(onSubmit)();
	};

	return (
		<ScreenContainer
			scrollable
			avoidKeyboard
			contentContainerStyle={{ justifyContent: 'space-between' }}
		>
			<View style={{ gap: 12 }}>
				<View style={{ gap: 4, marginBottom: 4 }}>
					<AppText variant="heading">
						Criar sua conta
					</AppText>

					<AppText variant="caption" color={colors.textSecondary}>
						Leva menos de um minuto.
					</AppText>
				</View>

				<Controller
					control={control}
					name="full_name"
					render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
						<Input
							label="Nome Completo"
							placeholder="André"
							onChangeText={onChange}
							onBlur={onBlur}
							value={value}
							error={error?.message}
						/>
					)}
				/>

				<Controller
					control={control}
					name="email"
					render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
						<Input
							label="E-mail"
							placeholder="voce@exemplo.com"
							keyboardType="email-address"
							autoCapitalize="none"
							onChangeText={onChange}
							onBlur={onBlur}
							value={value}
							error={error?.message}
						/>
					)}
				/>

				<View style={{ gap: 6 }}>
					<Controller
						control={control}
						name="password"
						render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
							<Input
								label="Senha"
								placeholder="Crie uma senha"
								secureTextEntry
								autoCapitalize="none"
								onChangeText={onChange}
								onBlur={onBlur}
								value={value}
								error={error?.message}
							/>
						)}
					/>
					<AppText variant="small" color={colors.textSecondary}>
						Mínimo de 6 caracteres
					</AppText>
				</View>

				<Controller
					control={control}
					name="confirmPassword"
					render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
						<Input
							label="Confirmar Senha"
							placeholder="Repita a senha"
							secureTextEntry
							autoCapitalize="none"
							onChangeText={onChange}
							onBlur={onBlur}
							value={value}
							error={error?.message}
						/>
					)}
				/>

				{error && (<AppText variant="caption" color={colors.error}>{error}</AppText>)}

				<Button
					title="Criar conta"
					accessibilityLabel="Criar conta"
					onPress={handleRegister}
					loading={isLoading}
				/>
			</View>

			<View
				style={{
					flexDirection: 'row',
					justifyContent: 'center',
					alignItems: 'center',
					marginTop: 32,
					gap: 4,
				}}
			>
				<AppText variant="caption" color={colors.textSecondary}>
					Já tem conta?
				</AppText>
				<TouchableOpacity onPress={() => router.push('/login')} activeOpacity={0.7}>
					<AppText variant="caption" color={colors.primary}>
						Entrar
					</AppText>
				</TouchableOpacity>
			</View>
		</ScreenContainer>
	);
}