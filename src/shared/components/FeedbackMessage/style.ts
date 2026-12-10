import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	card: {
		width: '100%',
		borderRadius: 14,
		borderWidth: 1,
		padding: 16,
		alignItems: 'center',
		gap: 10,
	},
	iconBadge: {
		width: 40,
		height: 40,
		borderRadius: 20,
		alignItems: 'center',
		justifyContent: 'center',
	},
	textGroup: {
		alignItems: 'center',
		gap: 4,
	},
	title: {
		fontSize: 15,
		fontWeight: '600',
		textAlign: 'center',
	},
	description: {
		fontSize: 13,
		lineHeight: 18,
		color: '#4B5563',
		textAlign: 'center',
	},

})
