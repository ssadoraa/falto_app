import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { View } from "react-native";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { resetPasswordSchema, type ResetPasswordFormData } from "../schemas/resetPasswordSchema";
import { useResetPassword } from "../hooks/useResetPassword";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { AppText } from "@/shared/components/AppText";
import { colors } from "@/theme";

interface ResetPasswordProps {
	onSuccess: () => void
}

export function ResetPasswordForm({ onSuccess }: ResetPasswordProps) {
	const { control, handleSubmit } = useForm<ResetPasswordFormData>({
		resolver: zodResolver(resetPasswordSchema),
		defaultValues: {
			password: "",
			confirmPassword: ""
		},
		mode: "onBlur"
	});

	const { resetPassword: resetPasswordUser, isLoading, error } = useResetPassword();
	const onSubmit = async (data: ResetPasswordFormData) => {
		const success = await resetPasswordUser(data.password);
		if (success) onSuccess();
	} 

	const handleResetPassword = () => {
		handleSubmit(onSubmit)();
	};

	return (
		<ScreenContainer
			scrollable
			avoidKeyboard
			contentContainerStyle={{ justifyContent: 'space-between' }}
		>
			<View style={{ gap: 16 }}>
				<Controller
					control={control}
					name="password"
					render={({ field: { onChange, onBlur, value}, fieldState: { error }}) => (
						<Input
							label="Nova Senha"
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
							autoCapitalize="none"
							onChangeText={onChange}
							onBlur={onBlur}
							value={value}
							error={error?.message}
						/>
					)}
				/>

				<AppText variant="caption" color={colors.error}>
					{error}
				</AppText>

				<Button 
					title="Redefinir senha"
					accessibilityLabel="Redefinir senha"
					onPress={handleResetPassword}
					loading={isLoading}
				/>
			</View>
		</ScreenContainer>
	)
}