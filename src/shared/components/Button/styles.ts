import { StyleSheet } from 'react-native';
import { colors, typography } from '@/theme';

export const styles = StyleSheet.create({
	button: {
		height: 40,
		borderRadius: 10,
		justifyContent: 'center',
		alignItems: 'center',
		paddingHorizontal: 20,
	},

	primary: {
		backgroundColor: colors.primary,
	},

	secondary: {
		backgroundColor: colors.primaryLight,
		borderWidth: 1,
		borderColor: colors.border,
	},

	outline: {
		backgroundColor: 'transparent',
		borderWidth: 1,
		borderColor: colors.primary,
	},

	text: {
		fontFamily: typography.fontFamily.bold,
		fontSize: typography.fontSize.md,
	},

	primaryText: {
		color: colors.white,
	},

	secondaryText: {
		color: colors.primary,
	},

	outlineText: {
		color: colors.primary,
	},

	disabled: {
		opacity: 0.5,
	},

	pressed: {
		opacity: 0.8,
	},

	buttonDefault: {
		minHeight: 48,
		paddingHorizontal: 20,
		borderRadius: 12,
	},
	buttonSmall: {
		minHeight: 34,
		paddingHorizontal: 12,
		borderRadius: 8,
	},
	textSmall: {
		fontSize: 13,
	}
});