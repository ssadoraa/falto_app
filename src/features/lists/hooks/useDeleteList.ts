import { useState } from "react";
import { deleteList } from "../services/listsService";

export function useDeleteList() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function deleteL(listId: string): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		try {
   			return await deleteList(listId);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Não foi possível deletar a lista."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { deleteL, isLoading, error };
}