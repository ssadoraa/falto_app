import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { TouchableOpacity, View } from "react-native";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { type LoginFormData, loginSchema } from "../schemas/loginSchema";
import { useLogin } from "../hooks/useLogin";
import { colors } from "@/theme";
import { AppText } from "@/shared/components/AppText";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/shared/components/ScreenContainer";

export function LoginForm() {
	const router = useRouter();
	const { control, handleSubmit } = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: ""
		},
		mode: "onBlur"
	});

	const { login: loginUser, isLoading, error } = useLogin();

	const onSubmit = async (data: LoginFormData) => {
		await loginUser(data);
	} 

	const handleLogin = () => {
		handleSubmit(onSubmit)();
	};

	return (
		<ScreenContainer
			scrollable
			avoidKeyboard
			contentContainerStyle={{ justifyContent: 'space-between' }}
		>
			<View style={{ gap: 16 }}>
				<View style={{ gap: 4, marginBottom: 4 }}>
					<AppText variant="heading">
						Entre
					</AppText>

					<AppText variant="caption" color={colors.textSecondary}>
						Que bom te ver de novo!
					</AppText>
				</View>

				<Controller
					control={control}
					name="email"
					render={({ field: { onChange, onBlur, value}, fieldState: { error }}) => (
						<Input
							label="E-mail"
							placeholder="Informe seu e-mail"
							keyboardType="email-address"
							autoCapitalize="none"
							onChangeText={onChange}
							onBlur={onBlur}
							value={value}
							error={error?.message}
						/>
					)}
				/>

				<View>
					<Controller
						control={control}
						name="password"
						render={({ field: { onChange, onBlur, value}, fieldState: { error }}) => (
							<Input
								label="Senha"
								placeholder="**********"
								secureTextEntry
								autoCapitalize="none"
								onChangeText={onChange}
								onBlur={onBlur}
								value={value}
								error={error?.message}
							/>
						)}
					/>
					<TouchableOpacity onPress={() => router.push('/forgot-password')} style={{ marginTop: 10, alignSelf: 'flex-end' }}>
						<AppText variant="small" color={colors.primary}>
							Esqueci a senha
						</AppText>
					</TouchableOpacity>
				</View>

				{error && (<AppText variant="caption" color={colors.error}>{error}</AppText>)}

				<Button 
					title="Entrar"
					accessibilityLabel="Entrar"
					onPress={handleLogin}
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
					Ainda não possui conta?
				</AppText>
				<TouchableOpacity onPress={() => router.push('/register')} activeOpacity={0.7}>
					<AppText variant="caption" color={colors.primary}>
						Cadastre-se
					</AppText>
				</TouchableOpacity>
			</View>
		</ScreenContainer>
	)
}