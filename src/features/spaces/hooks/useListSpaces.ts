import { useState } from "react";
import type { SpaceWithMembersCount } from "../types/spacesType";
import { listSpaces } from "../services/spacesService";

export function useListSpaces() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [spaces, setSpaces] = useState<SpaceWithMembersCount[]>([]);

	async function list(): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		try { 
			setSpaces(await listSpaces());
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível carregar os espaços do usuário."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { spaces, list, isLoading, error };
}