import { useState } from "react";
import type { RegisterFormData } from "../schemas/registerSchema";
import { signUp } from "../services/authService";

export function useRegister() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function register(data: RegisterFormData): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		const { confirmPassword, ...credentials } = data;

		try { 
			await signUp(credentials);
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível realizar o cadastro."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { register, isLoading, error	};
}