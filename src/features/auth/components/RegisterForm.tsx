import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterFormData } from "../schemas/registerSchema"
import { Text, View } from "react-native";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { useRegister } from "../hooks/useRegister";
import { AppText } from "@/shared/components/AppText";
import { colors } from "@/theme";

export function RegisterForm() {
	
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
		<View>
			
			<AppText variant="title">
				Criar sua conta
			</AppText>
			
			<AppText variant="subtitle" color={colors.textSecondary}>
				Leva menos de 1 minuto
			</AppText>


			<Controller
				control={control}
				name="full_name"
				render={({ field: { onChange, onBlur, value}, fieldState: { error }}) => (
					<Input
						label="Nome Completo"
						placeholder="Informe seu nome completo"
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
				render={({ field: { onChange, onBlur, value}, fieldState: { error }}) => (
					<Input
						label="Email"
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

			<Controller
				control={control}
				name="confirmPassword"
				render={({ field: { onChange, onBlur, value}, fieldState: { error }}) => (
					<Input
						label="Confirme a senha"
						placeholder="**********"
						secureTextEntry
						onChangeText={onChange}
						onBlur={onBlur}
						value={value}
						error={error?.message}
					/>
				)}
			/>

			{error && <Text>{error}</Text>}

			<Button 
				title="Criar conta"
				onPress={handleRegister}
				loading={isLoading}
			/>
		</View>
	)
}