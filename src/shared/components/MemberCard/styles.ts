import { colors } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	card: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: colors.white,
		borderRadius: 16,
		paddingVertical: 12,
		paddingHorizontal: 14,
		marginBottom: 12,
		elevation: 2,
	},

	avatar: {
		width: 40,
		height: 40,
		borderRadius: 22,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 14,
	}
});