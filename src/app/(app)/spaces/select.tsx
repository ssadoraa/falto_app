import { SpaceList } from "@/features/spaces/components/SpaceList";
import { AppText } from "@/shared/components/AppText";
import { View } from "react-native";

export default function SpaceSelectScreen() {
	return (
		<View>
			<AppText variant="title">
				Space Select Screen
			</AppText>
			<SpaceList />
		</View>
	)
};