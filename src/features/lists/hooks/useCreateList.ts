import { useState } from "react";
import { CreateListDTO, List } from "../types/listsType";
import { createList } from "../services/listsService";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";

export function useCreateList() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const { activeSpaceId } = useActiveSpace();

	async function create(data: CreateListDTO): Promise<List | null> {
		setError(null);

		if (!activeSpaceId) {
			setError("Nenhum espaço ativo selecionado.");
			return null;
		}

		setIsLoading(true);

		try {
			return await createList(activeSpaceId, data);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Não foi possível criar a lista."
			);
			return null;
		} finally {
			setIsLoading(false);
		}
	}

	return { create, isLoading, error };
}