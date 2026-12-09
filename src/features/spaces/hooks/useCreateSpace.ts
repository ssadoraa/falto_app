import { useState } from "react";
import type { CreateSpaceDTO, Space } from "../types/spacesType";
import { createSpace } from "../services/spacesService";

export function useCreateSpace() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function create(data: CreateSpaceDTO): Promise<Space | null> {
		setIsLoading(true);
		setError(null);

		try { 
			return await createSpace(data);
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível criar o espaço."
			);
			return null;
		} finally {
			setIsLoading(false);
		}
	}

	return { create, isLoading, error };
}