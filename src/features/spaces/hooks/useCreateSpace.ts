import { useState } from "react";
import type { CreateSpaceDTO } from "../types/spacesType";
import { createSpace } from "../services/spacesService";

export function useCreateSpace() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function create(data: CreateSpaceDTO): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		try { 
			await createSpace(data);
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível criar o espaço."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { create, isLoading, error };
}