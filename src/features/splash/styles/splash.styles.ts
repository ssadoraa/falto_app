import { StyleSheet } from 'react-native';
import { SPLASH_COLORS } from '../constants/splash.constants';

export const splashStyles = StyleSheet.create({
	root: {
		...StyleSheet.absoluteFill,
		backgroundColor: SPLASH_COLORS.primary,
	},
	center: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		gap: 20,
	},
	logoBox: {
		width: 112,
		height: 112,
	},
	tile: {
		width: 112,
		height: 112,
		borderRadius: 34,
		backgroundColor: SPLASH_COLORS.white,
		alignItems: 'center',
		justifyContent: 'center',
	},
	ring: {
		...StyleSheet.absoluteFill,
		borderRadius: 34,
		borderWidth: 2,
		borderColor: SPLASH_COLORS.white,
	},
	word: {
		fontSize: 60,
		fontWeight: '700',
		letterSpacing: -1.5,
		color: SPLASH_COLORS.white,
	},
	tag: {
		fontSize: 16,
		fontWeight: '500',
		color: SPLASH_COLORS.white,
		textAlign: 'center',
		maxWidth: 240,
	},
});