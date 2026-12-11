import { StyleSheet } from 'react-native';
import { typography } from '@/theme';

export const styles = StyleSheet.create({
	heading: {
		fontFamily: typography.fontFamily.bold,
		fontSize: typography.fontSize.xxxl,
		lineHeight: typography.lineHeight.xxxl,
		letterSpacing: typography.letterSpacing.tight,
	},

	title: {
		fontFamily: typography.fontFamily.bold,
		fontSize: typography.fontSize.xxl,
		lineHeight: typography.lineHeight.xxl,
		letterSpacing: typography.letterSpacing.tight,
	},

	subtitle: {
		fontFamily: typography.fontFamily.regular,
		fontSize: typography.fontSize.lg,
		lineHeight: typography.lineHeight.lg,
	},

	sectionTitle: {
		fontFamily: typography.fontFamily.semiBold,
		fontSize: typography.fontSize.xl,
		lineHeight: typography.lineHeight.xl,
	},

	body: {
		fontFamily: typography.fontFamily.regular,
		fontSize: typography.fontSize.lg,
		lineHeight: typography.lineHeight.lg,
	},

	caption: {
		fontFamily: typography.fontFamily.regular,
		fontSize: typography.fontSize.md,
		lineHeight: typography.lineHeight.md,
	},

	small: {
		fontFamily: typography.fontFamily.semiBold,
		fontSize: typography.fontSize.xs,
		lineHeight: typography.lineHeight.xs,
		letterSpacing: typography.letterSpacing.wide,
	},
});