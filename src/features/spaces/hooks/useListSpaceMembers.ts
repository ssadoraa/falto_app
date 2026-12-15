import { useState } from "react";
import { listSpaceMembers } from "../services/spaceMembersService";
import { type SpaceMember } from "../types/spaceMembers";

export function useListSpaceMembers() {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [spaceMembers, setSpaceMembers] = useState<SpaceMember[]>([]);

	async function listMembers(spaceId: string): Promise<boolean> {
		setIsLoading(true);
		setError(null);

		try { 
			setSpaceMembers(await listSpaceMembers(spaceId));
			return true;
		} catch (err) {
			setError(
				err instanceof Error
				? err.message
				: "Não foi possível carregar os membros do espaço."
			);
			return false;
		} finally {
			setIsLoading(false);
		}
	}

	return { spaceMembers, listMembers, isLoading, error };
}