import { useState } from "react";
import { updateList } from "../services/listsService";

export function useUpdateList() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function update(listId: string, newName: string): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		try { 
			await updateList(listId, newName);
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível atualizar a lista."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { update, isLoading, error };
}