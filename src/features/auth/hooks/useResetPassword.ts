import { useState } from "react";
import { updatePassword } from "../services/passwordUpdateService";

export function useResetPassword() {
	
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function resetPassword(data: string): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		try { 
			await updatePassword(data);
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível realizar a redefinição de senha."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { resetPassword, isLoading, error };
}