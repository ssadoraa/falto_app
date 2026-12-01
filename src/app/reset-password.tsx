import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { supabase } from "@/services/supabase";
import { AppText } from "@/shared/components/AppText";
import { Button } from "@/shared/components/Button";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { View } from "react-native";

type Status = 'loading' | 'success' | 'error';

export default function ResetPassword() {
	
	const { code } = useLocalSearchParams<{ code?: string }>();
	const isProcessed = useRef<boolean>(false);
	const [status, setStatus] = useState<Status>('loading');
	const [isPasswordUpdated, setIsPasswordUpdated] = useState(false);

	const { signOut } = useAuth();
	const router = useRouter();

	async function handleBackToLogin() {
		await signOut();
		router.replace("/(auth)/login");
	}

	useEffect(() => {
		async function exchangeCode() {
			if (!code) {
				setStatus('error');
				return;
			}

			if (isProcessed.current) return;
			isProcessed.current = true;

			const { error } = await supabase.auth.exchangeCodeForSession(code);
			if (error){
				console.log(error);
				setStatus('error')
			} else {
				setStatus('success');
			}
		}

		exchangeCode();
	}, [code])

	return (
		<View>
			{status === 'loading' ? (
				<AppText variant="subtitle">
					Validando link de recuperação...
				</AppText>
			) : status === 'success' ? (
				isPasswordUpdated ? (
					<>
						<AppText variant="subtitle">
							Senha redefinida com sucesso!
						</AppText>

						<Button 
							title="Voltar para o login"
							onPress={handleBackToLogin}
						/>
					</>
				) : (
					<>
						<AppText variant="subtitle">
							Link validado! Agora você pode cadastrar uma nova senha.
						</AppText>
						<ResetPasswordForm 
							onSuccess={() => setIsPasswordUpdated(true)}
						/>
					</>
				)
			) : status === 'error' ? (
				<AppText variant="subtitle">
					Link inválido ou expirado. Solicite uma nova recuperação.
				</AppText>
			) : null}
		</View>
	)
}