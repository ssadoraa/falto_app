import { useEffect } from "react";
import { Redirect } from "expo-router";
import { useListSpaces } from "@/features/spaces/hooks/useListSpaces";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";
import { LoadingSpinner } from "@/shared/components/LoadingSpinner";
import { AppText } from "@/shared/components/AppText";
import { colors } from "@/theme";

export default function Index() {
	const { spaces, list, isLoading, error } = useListSpaces();

	const {
		activeSpaceId,
		isLoading: isActiveSpaceLoading,
		setActiveSpace,
		error: errorProvider,
	} = useActiveSpace();

	useEffect(() => {
		list();
	}, []);

	const activeSpace = spaces.find(
		(space) => space.id === activeSpaceId
	);

	useEffect(() => {
		if (isLoading || isActiveSpaceLoading || error || errorProvider) return;
		if (spaces.length !== 1) return;

		const onlySpaceId = spaces[0].id;

		if (activeSpaceId === onlySpaceId) return;

		setActiveSpace(onlySpaceId).catch(() => {});
	}, [ spaces, isLoading, isActiveSpaceLoading, error, errorProvider, activeSpaceId, setActiveSpace ]);

	if (isLoading || isActiveSpaceLoading) return <LoadingSpinner />;
	if (error || errorProvider) {
		return (
			<AppText variant="body" color={colors.error}>
				{error || errorProvider}
			</AppText>
		);
	}

	if (spaces.length === 0) return <Redirect href="/spaces/create" />;

	if (spaces.length === 1) {
		if (activeSpaceId !== spaces[0].id) return <LoadingSpinner />;
		return <Redirect href={`/spaces/${spaces[0].id}`} />;
	}

	if (activeSpace) return <Redirect href={`/spaces/${activeSpace.id}`} />;

	return <Redirect href="/spaces/select" />;
}