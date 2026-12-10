import { StyleSheet } from "react-native";
import { colors } from "@/theme";

export const styles = StyleSheet.create({
	linespace: {
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
		marginVertical: 4,
	},

	halfline: {
		flex: 1,
		height: 1,
		backgroundColor: colors.border
	}
});