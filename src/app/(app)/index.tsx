import { useListSpaces } from "@/features/spaces/hooks/useListSpaces";
import { Redirect } from "expo-router";
import { useEffect } from "react";

export default function Index() {
	const { spaces, list, isLoading, error } = useListSpaces();

	useEffect(() => {
		list();
	}, []);

	if (isLoading) return null;
	if (error) return null;

	if (spaces.length === 0) {
		return <Redirect href="/spaces/create" />
	} else if (spaces.length === 1) {
		return <Redirect href={`/spaces/${spaces[0].id}`} />
	} else {
		return <Redirect href="/spaces/select" />;
	}
}