import { useEffect } from "react";
import { FlatList, Pressable, View } from "react-native";
import { AppText } from "@/shared/components/AppText";
import { useListSpaces } from "../hooks/useListSpaces";
import { useRouter } from "expo-router";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";
import { LoadingSpinner } from "@/shared/components/LoadingSpinner";
import { MemberCard } from "@/shared/components/MemberCard";
import { getNameInitials } from "../utils/getNameInitials";
import { Button } from "@/shared/components/Button";

interface SpaceListProps {
	activeSpaceId: string | null;
}

export function SpaceList({ activeSpaceId }: SpaceListProps) {
	const router = useRouter();
	const { setActiveSpace, error: errorActive } = useActiveSpace();
	const { spaces, list: listSpaces, isLoading, error } = useListSpaces();

	useEffect(() => {
		void listSpaces();
	}, []);

	function handleNewSpace() {
		router.replace("/(app)/spaces/create");
	}

	function handleInviteCode() {
		router.replace("/(app)/spaces/create");
	}

	return (
		<View style={{ flex: 1, gap: 16}}>
			{isLoading && <LoadingSpinner testID="spaces-loading-spinner" />}

			{error && <AppText>{error}</AppText>}

			<FlatList
				style={{ flex: 1 }}
				contentContainerStyle={{ flexGrow: 1, gap: 12, paddingBottom: 8 }}
				data={spaces}
				keyExtractor={(item, index) => String(item.id ?? index)}
				renderItem={({ item }) => {
					const memberCount = item.space_members?.[0]?.count ?? 0;
					const subtext = `${memberCount} ${memberCount === 1 ? "membro" : "membros"}`;

					return (
						<Pressable
							onPress={async () => {
								try {
									await setActiveSpace(item.id);
									router.replace({
										pathname: "/spaces/[spaceId]",
										params: { spaceId: item.id },
									});
								} catch {}
							}}
						>
							<MemberCard
								inicial={getNameInitials(item.name)}
								name={item.name}
								isSelected={item.id === activeSpaceId}
								subtext={subtext}
							/>
						</Pressable>
					);
				}}
			/>

			{errorActive && <AppText>{errorActive}</AppText>}

			<View style={{ gap: 12, paddingBottom: 16 }}>
				<Button
					title="+ Criar novo espaço"
					accessibilityLabel="Criar novo espaço"
					variant="primary"
					onPress={handleNewSpace}
				/>

				<Button
					title="Entrar com código"
					accessibilityLabel="Entrar com código"
					variant="outline"
					onPress={handleInviteCode}
				/>
			</View>
		</View>
	);
}