import { SpaceList } from "@/features/spaces/components/SpaceList";
import { AppText } from "@/shared/components/AppText";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";
import { colors } from "@/theme";
import { View } from "react-native";

export default function SpaceSelectScreen() {
	const { activeSpaceId } = useActiveSpace();

	return (
		<ScreenContainer avoidKeyboard contentContainerStyle={{ gap: 20 }}>
			<View style={{ gap: 4 }}>
				<AppText variant="title">
					Trocar de Espaço
				</AppText>

				<AppText variant="small" color={colors.textSecondary}>
					Cada espaço tem suas próprias listas e membros
				</AppText>
			</View>

			<SpaceList activeSpaceId={activeSpaceId} />
		</ScreenContainer>
	);
}