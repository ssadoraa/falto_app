import { useState } from "react";
import { List } from "../types/listsType";
import { listSpaceLists } from "../services/listsService";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";

export function useListSpaceLists() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [lists, setLists] = useState<List[]>([]);
	const { activeSpaceId } = useActiveSpace();

	async function list(): Promise<boolean> {
		setError(null);
		
		if (!activeSpaceId) {
			setError("Nenhum espaço ativo selecionado.");
			return false;
		}
		
		setIsLoading(true);

		try { 
			setLists(await listSpaceLists(activeSpaceId));
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível carregar as listas do espaço."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { lists, list, isLoading, error };
}