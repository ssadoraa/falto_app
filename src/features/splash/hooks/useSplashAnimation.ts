import { useEffect, useRef } from 'react';
import { Easing, useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';
import { SPLASH_ANIMATION, SPLASH_TIMING } from '../constants/splash.constants';

type Props = {
	onFinish: () => void;
};

export function useSplashAnimation({ onFinish }: Props) {
	const onFinishRef = useRef(onFinish);

	useEffect(() => {
		onFinishRef.current = onFinish;
	}, [onFinish]);

	const tile = useSharedValue(0);
	const ring = useSharedValue(0);
	const word = useSharedValue(0);
	const tag = useSharedValue(0);
	const exit = useSharedValue(0);

	useEffect(() => {
		tile.value = withDelay(
            SPLASH_ANIMATION.tileDelay,
            withSpring(1, { damping: 15, stiffness: 100 })
        );
		ring.value = withDelay(
			SPLASH_ANIMATION.ringDelay,
			withTiming(1, {
				duration: 1400,
				easing: Easing.out(Easing.quad),
			})
		);

		word.value = withDelay(
			SPLASH_ANIMATION.wordDelay,
			withTiming(1, { duration: 600 })
		);

		tag.value = withDelay(
			SPLASH_ANIMATION.tagDelay,
			withTiming(1, { duration: 600 })
		);

		const fadeStart = SPLASH_TIMING.animation + SPLASH_TIMING.finalPause;

		const fadeTimer = setTimeout(() => {
			exit.value = withTiming(1, {
				duration: SPLASH_TIMING.fade,
				easing: Easing.inOut(Easing.quad),
			});
		}, fadeStart);

		const finishTimer = setTimeout(
			() => onFinishRef.current(),
			fadeStart + SPLASH_TIMING.fade
		);

		return () => {
			clearTimeout(fadeTimer);
			clearTimeout(finishTimer);
		};
	}, []);

	const rootStyle = useAnimatedStyle(() => ({
		opacity: 1 - exit.value,
		transform: [{ scale: 1 + 0.04 * exit.value }],
	}));

	const tileStyle = useAnimatedStyle(() => ({
		transform: [{ scale: tile.value }],
	}));

	const ringStyle = useAnimatedStyle(() => ({
		opacity: 0.6 * (1 - ring.value),
		transform: [{ scale: 1 + 1.2 * ring.value }],
	}));

	const wordStyle = useAnimatedStyle(() => ({
		opacity: word.value,
		transform: [{ translateY: 16 * (1 - word.value) }],
	}));

	const tagStyle = useAnimatedStyle(() => ({
		opacity: tag.value,
		transform: [{ translateY: 12 * (1 - tag.value) }],
	}));

	return {
		rootStyle,
		tileStyle,
		ringStyle,
		wordStyle,
		tagStyle,
	};
}