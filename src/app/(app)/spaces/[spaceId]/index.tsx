import { useListSpaces } from "@/features/spaces/hooks/useListSpaces";
import { AppText } from "@/shared/components/AppText";
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";

export default function SpaceHome() {
	const { spaceId } = useLocalSearchParams<{ spaceId: string; }>();
	const { spaces, list, isLoading, error } = useListSpaces();

	useEffect (() => {
		list()
	}, [])

	if (isLoading)
		return null;
	
	if (error)
		return null;

	const space = spaces.find((sp) => sp.id === spaceId) ?? null;
	if (!space) return null;

	return (
		<AppText variant="title">
			{space.name}
		</AppText>
	)
}