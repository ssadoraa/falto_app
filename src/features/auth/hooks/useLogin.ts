import { useState } from "react";
import { signIn } from "../services/authService";
import type { LoginFormData } from "../schemas/loginSchema";

export function useLogin() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function login(data: LoginFormData): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		try { 
			await signIn(data);
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível realizar o login."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { login, isLoading, error };
}