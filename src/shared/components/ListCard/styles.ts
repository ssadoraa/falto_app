import { colors } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	card: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 12,
		backgroundColor: "#FCFBF9",
		borderRadius: 20,
		paddingHorizontal: 18,
		paddingVertical: 14,
		shadowColor: "#1C1917",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.05,
		shadowRadius: 10,
		elevation: 2,
	},

	info: {
		flex: 1,
		gap: 4,
	},

	name: {
		flexShrink: 1,
	},

	statusBadge: {
		paddingHorizontal: 9,
		paddingVertical: 5,
		borderRadius: 12,
		alignSelf: "center",
	},

	statusText: {
		fontSize: 10,
		fontWeight: "600",
	},

	statusActive: {
		backgroundColor: colors.primaryLight,
	},

	statusActiveText: {
		color: colors.primary,
	},

	statusCompleted: {
		backgroundColor: "#EAF4ED",
	},

	statusCompletedText: {
		color: "#287548",
	},

	statusTransferred: {
		backgroundColor: "#EDF1FA",
	},

	statusTransferredText: {
		color: "#506C9B",
	},

	statusIncomplete: {
		backgroundColor: "#FFF2E5",
	},

	statusIncompleteText: {
		color: "#A56829",
	}
});