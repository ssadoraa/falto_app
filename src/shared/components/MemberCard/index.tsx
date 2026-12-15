import { View } from "react-native";
import { styles } from "./styles";
import { AppText } from "../AppText";
import { colors } from "@/theme";

type MemberCardProps = {
	name: string,
	inicial: string,
}

export function MemberCard({ name, inicial }: MemberCardProps) {
	return (
		<View style={styles.card} >
			<View style={[styles.avatar, { backgroundColor: colors.primary }]}>
				<AppText color={colors.white}>{inicial}</AppText>
			</View>

			<AppText>{name}</AppText>
		</View>
	);
}