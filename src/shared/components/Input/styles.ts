import { StyleSheet } from 'react-native';
import { colors, typography } from '@/theme';

export const styles = StyleSheet.create({
	container: {
		width: '100%',
		gap: 6,
	},

	label: {
		fontFamily: typography.fontFamily.bold,
		fontSize: typography.fontSize.sm,
		color: colors.text,
	},

	input: {
		height: 52,
		backgroundColor: colors.white,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: 10,
		paddingHorizontal: 14,
		fontFamily: typography.fontFamily.regular,
		fontSize: typography.fontSize.md,
		color: colors.text,
	},

	inputError: {
		borderColor: colors.error,
	},

	errorText: {
		fontFamily: typography.fontFamily.regular,
		fontSize: typography.fontSize.xs,
		color: colors.error,
	},
});