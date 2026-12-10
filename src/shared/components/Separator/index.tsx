import { View } from "react-native";
import { colors } from "@/theme";
import { AppText } from "../AppText";
import { styles } from "./styles";

interface SeparatorProps {
	text: string
}

export function Separator({text}: SeparatorProps) {
	return (
		<View style={styles.linespace}>
			<View style={styles.halfline} />

			<AppText variant="small" color={colors.textSecondary}>
				{text}
			</AppText>

			<View style={styles.halfline} />
		</View>
	);
}