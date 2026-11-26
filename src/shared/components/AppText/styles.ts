
import { StyleSheet } from 'react-native';
import { typography } from '@/theme';

export const styles = StyleSheet.create({
	heading: {
		fontFamily: typography.fontFamily.bold,
		fontSize: typography.fontSize.xxxl,
		lineHeight: typography.lineHeight.xxxl,
	},

	title: {
		fontFamily: typography.fontFamily.bold,
		fontSize: typography.fontSize.xxl,
		lineHeight: typography.lineHeight.xxl,
	},

	subtitle: {
		fontFamily: typography.fontFamily.bold,
		fontSize: typography.fontSize.lg,
		lineHeight: typography.lineHeight.lg,
	},

	body: {
		fontFamily: typography.fontFamily.regular,
		fontSize: typography.fontSize.md,
		lineHeight: typography.lineHeight.md,
	},

	caption: {
		fontFamily: typography.fontFamily.regular,
		fontSize: typography.fontSize.sm,
		lineHeight: typography.lineHeight.sm,
	},

	small: {
		fontFamily: typography.fontFamily.regular,
		fontSize: typography.fontSize.xs,
		lineHeight: typography.lineHeight.xs,
	},
});