import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { supabase } from "@/services/supabase";
import { AppText } from "@/shared/components/AppText";
import { FeedbackCard } from "@/shared/components/FeedbackMessage";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { colors } from "@/theme";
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

	const renderContent = () => {
		if (status === 'loading') {
			return (
				<FeedbackCard
					variant="loading"
					title="Validando link de recuperação"
					description="Aguarde um instante enquanto verificamos seu acesso."
				/>
			)
		}

		if (status === 'error') {
			return (
				<FeedbackCard
					variant="error"
					title="Link inválido ou expirado"
					description="Solicite uma nova recuperação de senha para continuar."
					actionLabel="Voltar para o login"
					onAction={handleBackToLogin}
				/>
			)
		}

		if (isPasswordUpdated) {
			return (
				<FeedbackCard
					variant="success"
					title="Senha redefinida com sucesso!"
					description="Você já pode acessar sua conta com a nova senha."
					actionLabel="Voltar para o login"
					onAction={handleBackToLogin}
				/>
			)
		}

		return (
			<View>
				<AppText variant="heading">
					Criar nova senha
				</AppText>

				<FeedbackCard
					variant="success"
					title="Link validado"
					description="Agora você pode cadastrar uma nova senha abaixo."
				/>

				<ResetPasswordForm onSuccess={() => setIsPasswordUpdated(true)} />
			</View>
		)
	}

	return (
		<ScreenContainer scrollable avoidKeyboard>
			<View >{renderContent()}</View>
		</ScreenContainer>
	)
}