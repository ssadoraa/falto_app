import { SpaceMembersList } from "@/features/spaces/components/SpaceMembersList";
import { useListSpaces } from "@/features/spaces/hooks/useListSpaces";
import { AppText } from "@/shared/components/AppText";
import { Button } from "@/shared/components/Button";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { useAuth } from "@/shared/hooks/useAuth";
import { colors } from "@/theme";
import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

export default function SpaceHome() {
	const { spaceId } = useLocalSearchParams<{ spaceId: string; }>();
	const { spaces, list, isLoading, error } = useListSpaces();
	const { user } = useAuth();

	useEffect (() => {
		list()
	}, [])

	if (isLoading) return null;
	if (error) return null;

	const space = spaces.find((sp) => sp.id === spaceId) ?? null;
	if (!space) return null;

	const handleShared = () => {
	};

	return (
		<ScreenContainer avoidKeyboard >
			<View style={{ marginBottom: 24, marginTop: 16 }}>
				<AppText variant="title">
					{space.name}
				</AppText>
			</View>

			<View style={{ padding: 12, gap: 16, marginBottom: 24, backgroundColor: colors.primaryLight, borderRadius: 12, borderWidth: 1, borderColor: colors.border }}>
				<AppText variant='sectionTitle' style={{ textAlign: 'center' }}>
					{space.invite_code}
				</AppText>

				<Button
					title="Compartilhar convite"
					accessibilityLabel="Compartilhar convite"
					variant='primary'
					onPress={handleShared}
				/>
			</View>
			
			<SpaceMembersList userId={user?.id} />
		</ScreenContainer>
	);
}