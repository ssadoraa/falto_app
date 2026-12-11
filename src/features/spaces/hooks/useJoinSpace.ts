import { useState } from "react";
import { joinSpace } from "../services/spacesService";

export function useJoinSpace() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function join(inviteCode: string): Promise<string | null> {
		setIsLoading(true);
		setError(null);

		try { 
			return await joinSpace(inviteCode);
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível entrar no espaço."
			);
			return null;
		} finally {
			setIsLoading(false);
		}
	}

	return { join, isLoading, error };
}