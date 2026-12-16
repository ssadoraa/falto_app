import { View } from "react-native";
import { styles } from "./styles";
import { AppText } from "../AppText";
import { colors } from "@/theme";

type MemberCardProps = {
	name: string;
	inicial: string;
	subtext?: string;
	isSelected?: boolean;
};

export function MemberCard({ name, inicial, subtext, isSelected }: MemberCardProps) {
	return (
		<View style={[styles.card, isSelected && styles.itemSelected]}>
			<View style={[styles.avatar, { backgroundColor: colors.primary }]}>
				<AppText variant="caption" color={colors.white}>
					{inicial}
				</AppText>
			</View>

			<View style={styles.info}>
				<AppText variant="subtitle">{name}</AppText>
				{subtext && <AppText color={colors.textSecondary} variant="small">{subtext}</AppText>}
			</View>

			{isSelected && (
				<View style={styles.badge}>
					<AppText variant="small" color={colors.primary}>
						Atual
					</AppText>
				</View>
			)}
		</View>
	);
}