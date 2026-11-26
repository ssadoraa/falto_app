import { useEffect } from 'react';
import { useAnimatedProps, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { SPLASH_STROKE_LENGTH } from '../constants/splash.constants';

export function useDrawPathAnimation(delay: number) {
	const offset = useSharedValue(SPLASH_STROKE_LENGTH);

	useEffect(() => {
		offset.value = withDelay(
			delay,
			withTiming(0, { duration: 450 })
		);
	}, [delay, offset]);

	return useAnimatedProps(() => ({
		strokeDashoffset: offset.value,
	}));
}
