import { createContext, useCallback, useEffect, useState, type ReactNode } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useAuth } from "@/shared/hooks/useAuth";
import { isSpaceMember } from "@/features/spaces/services/spaceMembersService";

export type ActiveSpaceContextData = {
	activeSpaceId: string | null;
	isLoading: boolean;
	error: string | null;
	setActiveSpace: (spaceId: string) => Promise<void>;
	clearActiveSpace: () => Promise<void>;
};

type ActiveSpaceProviderProps = {
	children: ReactNode;
}

export const ActiveSpaceContext = createContext<ActiveSpaceContextData | undefined>(undefined);

export function ActiveSpaceProvider({ children }: ActiveSpaceProviderProps) {
	const [activeSpaceId, setActiveSpaceId] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);
	const { user, isLoading: isAuthLoading } = useAuth();

	const setActiveSpace = useCallback(
		async (spaceId: string): Promise<void> => {
			if (!user) throw new Error("Usuário não autenticado.");

			try {
			setError(null);

			await AsyncStorage.setItem(`active_space_id_${user.id}`, spaceId);
			setActiveSpaceId(spaceId);
			} catch (err) {
			const message =
				err instanceof Error
				? err.message
				: "Não foi possível alterar o espaço ativo.";

			setError(message);
			throw err;
			}
		},
		[user]
	);
	
	async function clearActiveSpace(): Promise<void> {
		if (!user) throw new Error("Usuário não autenticado.");

		try {
			setError(null);

			await AsyncStorage.removeItem(`active_space_id_${user.id}`);
			setActiveSpaceId(null);
		} catch (err) {
			const message =
			err instanceof Error
				? err.message
				: "Não foi possível limpar o espaço ativo.";

			setError(message);
			throw err;
		}
	}

	useEffect(() => {
		if (isAuthLoading) return;
		setActiveSpaceId(null);
		setIsLoading(true);
		setError(null);

		let isCancelled = false;

		async function loadActiveSpace() {
			try {
				if (!user) {
					if (!isCancelled) setActiveSpaceId(null);
					return;
				}

				const storageKey = `active_space_id_${user.id}`;
				const savedSpaceId = await AsyncStorage.getItem(storageKey);

				if (!savedSpaceId) return;

				const isMember = await isSpaceMember(savedSpaceId, user.id);

				if (isCancelled) return;

				if (isMember) {
					setActiveSpaceId(savedSpaceId);
				} else {
					await AsyncStorage.removeItem(storageKey);
					if (isCancelled) return;
					setActiveSpaceId(null);
				}
			} catch (err) {
				if (!isCancelled) {
					setError(
						err instanceof Error
						? err.message
						: "Não foi possível recuperar o espaço ativo."
					);
				}
			} finally {
				if (!isCancelled) setIsLoading(false);
			}
		}
		loadActiveSpace();

		return () => {
			isCancelled = true;
		};
	}, [user, isAuthLoading]);

	return (
		<ActiveSpaceContext.Provider
			value={
				{
					activeSpaceId,
					isLoading,
					error,
					setActiveSpace,
					clearActiveSpace
				}
			}
		>
			{children}
		</ActiveSpaceContext.Provider>
	)
}