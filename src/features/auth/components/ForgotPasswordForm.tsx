import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { View } from "react-native";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { useForgotPassword } from "../hooks/useForgotPassword";
import { type ForgotPasswordFormData, forgotPasswordSchema } from "../schemas/forgotPasswordSchema";
import { useState } from "react";
import { AppText } from "@/shared/components/AppText";
import { colors } from "@/theme";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { BackButton } from "@/shared/components/BackButton";
import { FeedbackCard } from "@/shared/components/FeedbackMessage";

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
		if (success) setIsSuccess(true);
	} 

	const handleForgotPassword = () => {
		handleSubmit(onSubmit)();
	};

	return (
		<ScreenContainer scrollable avoidKeyboard>
			<View>
				<BackButton />

				<View style={{ gap: 16}} >
					<View style={{ gap: 8 }}>
						<AppText variant="heading">
							Recupere sua senha
						</AppText>

						<AppText variant="caption" color={colors.textSecondary} >
							Informe seu e-mail cadastrado. Enviaremos um link para você criar uma nova senha.
						</AppText>
					</View>

					<Controller
						control={control}
						name="email"
						render={({ field: { onChange, onBlur, value}, fieldState: { error }}) => (
							<Input
								label="E-mail"
								placeholder="Informe o e-mail para recuperação"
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
						<FeedbackCard
							variant="success"
							title="Link de recuperação enviado!"
							description="Verifique sua caixa de entrada e a pasta de spam para continuar."
						/>
					) : error ? (
						<FeedbackCard
							variant="error"
							title="Não foi possível enviar o link"
							description={error}
						/>
					) : null}

					<Button 
						title="Enviar link"
						accessibilityLabel="Enviar link"
						onPress={handleForgotPassword}
						loading={isLoading}
					/>
				</View>
			</View>
		</ScreenContainer>
	)
}