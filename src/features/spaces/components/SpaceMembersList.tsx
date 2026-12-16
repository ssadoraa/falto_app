import { useEffect } from "react";
import { FlatList, View } from "react-native";
import { AppText } from "@/shared/components/AppText";
import { useLocalSearchParams } from "expo-router";
import { useListSpaceMembers } from "../hooks/useListSpaceMembers";
import { LoadingSpinner } from "@/shared/components/LoadingSpinner";
import { MemberCard } from "@/shared/components/MemberCard";
import { getNameInitials } from "../utils/getNameInitials";

interface SpaceMembersListProps {
	userId: string | undefined;
}

export function SpaceMembersList({ userId }: SpaceMembersListProps) {
	const { spaceId } = useLocalSearchParams<{ spaceId: string }>();
	const { spaceMembers, listMembers, isLoading, error } = useListSpaceMembers();

	useEffect(() => {
		void listMembers(spaceId);
	}, [spaceId]);

	return (
		<View style={{ flex: 1}}>
			{isLoading && <LoadingSpinner testID="space-members-loading-spinner" />}

			{error && <AppText>{error}</AppText>}

			<AppText variant='caption' style={{ marginBottom: 12 }}>
				Membros
			</AppText>

			<FlatList
				style={{ flex: 1, gap: 12 }}
				contentContainerStyle={{ flexGrow: 1 }}
				data={spaceMembers}
				keyExtractor={(item, index) => String(item.user_id ?? index)}
				renderItem={({ item }) => (
					<MemberCard
						inicial={getNameInitials(item.profiles.full_name)}
						name={item.profiles.full_name}
						isSelected={item.user_id === userId}
					/>
				)}
			/>
		</View>
	);
}