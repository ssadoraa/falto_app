import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { Text, View } from "react-native";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { useForgotPassword } from "../hooks/useForgotPassword";
import { type ForgotPasswordFormData, forgotPasswordSchema } from "../schemas/forgotPasswordSchema";
import { useState } from "react";
import { AppText } from "@/shared/components/AppText";

export function ForgotPasswordForm() {
	
	const { control, handleSubmit } = useForm<ForgotPasswordFormData>({
		resolver: zodResolver(forgotPasswordSchema),
		defaultValues: {
			email: "",
		},
		mode: "onBlur"
	});

	const { forgotPassword: forgotPasswordUser, isLoading, error } = useForgotPassword();
	
	const [isSuccess, setIsSuccess] = useState<boolean>(false);
	const onSubmit = async (data: ForgotPasswordFormData) => {
		setIsSuccess(false);

		const success = await forgotPasswordUser(data.email);
		if (success)
			setIsSuccess(true);
	} 

	const handleForgotPassword = () => {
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

			{isSuccess ? (
				<AppText variant="title">
					Link de recuperação enviado! Verifique seu e-mail.
				</AppText>
			) : error ? (
				<Text>{error}</Text>
			) : null}

			<Button 
				title="Enviar link"
				onPress={handleForgotPassword}
				loading={isLoading}
			/>
		</View>
	)
}