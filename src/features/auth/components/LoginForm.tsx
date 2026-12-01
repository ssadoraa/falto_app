import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { Text, View } from "react-native";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { type LoginFormData, loginSchema } from "../schemas/loginSchema";
import { useLogin } from "../hooks/useLogin";

export function LoginForm() {
	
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
		<View style={{ gap: 16 }}>
			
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

			{error && <Text>{error}</Text>}

			<Button 
				title="Entrar"
				onPress={handleLogin}
				loading={isLoading}
			/>
		</View>
	)
}