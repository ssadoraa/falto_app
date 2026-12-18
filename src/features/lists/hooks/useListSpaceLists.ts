import { useCallback, useRef, useState } from "react";
import { List } from "../types/listsType";
import { listSpaceLists } from "../services/listsService";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";

export function useListSpaceLists() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [spaceLists, setSpaceLists] = useState<List[]>([]);
	const { activeSpaceId } = useActiveSpace();
	const requestIdRef = useRef(0);

	const list = useCallback(async (): Promise<boolean> => {
		const requestId = ++requestIdRef.current;

		setError(null);

		if (!activeSpaceId) {
			setSpaceLists([]);
			setIsLoading(false);
			setError("Nenhum espaço ativo selecionado.");
			return false;
		}

		setIsLoading(true);
		setSpaceLists([]);

		try {
			const lists = await listSpaceLists(activeSpaceId);

			if (requestId !== requestIdRef.current) return false;

			setSpaceLists(lists);
			return true;

		} catch (err) {
			if (requestId !== requestIdRef.current) return false;

			setSpaceLists([]);

			setError(
				err instanceof Error
					? err.message
					: "Não foi possível carregar as listas do espaço."
			);

			return false;

		} finally {
			if (requestId === requestIdRef.current) setIsLoading(false);
		}
	}, [activeSpaceId]);

	return { spaceLists, list, isLoading, error };
}