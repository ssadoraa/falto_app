import { StyleSheet } from 'react-native';
import { colors, typography } from '@/theme';

export const styles = StyleSheet.create({
	container: {
		width: '100%',
		gap: 4,
	},

	label: {
		fontFamily: typography.fontFamily.semiBold,
		fontSize: typography.fontSize.sm
	},

	input: {
		height: 38,
		backgroundColor: colors.white,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: 10,
		paddingHorizontal: 10,
		fontFamily: typography.fontFamily.regular,
		fontSize: typography.fontSize.sm,
		color: colors.text,
	},

	inputError: {
		borderColor: colors.error,
	},
});