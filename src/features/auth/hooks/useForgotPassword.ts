import { useState } from "react";
import { sendPasswordRecoveryEmail } from "../services/passwordRecoveryService";

export function useForgotPassword() {
	
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function forgotPassword(data: string): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		try { 
			await sendPasswordRecoveryEmail(data);
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível realizar o envio de e-mail para reset de senha."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { forgotPassword, isLoading, error };
}