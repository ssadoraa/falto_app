import { useState } from "react";
import { updateSpace } from "../services/spacesService";

export function useUpdateSpace() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function update(spaceId: string, newName: string): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		try { 
			await updateSpace(spaceId, newName);
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível atualizar o espaço."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { update, isLoading, error };
}