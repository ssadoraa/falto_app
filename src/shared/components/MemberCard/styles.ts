import { colors } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	card: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: colors.white,
		borderRadius: 16,
		paddingVertical: 12,
		paddingHorizontal: 14,
		marginBottom: 12,
		elevation: 2,
		borderWidth: 2,
		borderColor: "transparent",
	},

	avatar: {
		width: 38,
		height: 38,
		borderRadius: 22,
		justifyContent: "center",
		alignItems: "center",
		marginRight: 14,
	},

	info: {
		flex: 1,
		marginRight: 8,
	},

	badge: {
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 8,
		backgroundColor: `${colors.primary}15`,
	},

	itemSelected: {
		borderColor: colors.primary,
	},
});