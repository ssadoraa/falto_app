import Animated from 'react-native-reanimated';
import { Path } from 'react-native-svg';
import { SPLASH_COLORS, SPLASH_STROKE_LENGTH } from '../constants/splash.constants';
import { useDrawPathAnimation } from '../hooks/useDrawPathAnimation';

const AnimatedPath = Animated.createAnimatedComponent(Path);

type Props = {
	d: string;
	delay: number;
};

export function DrawPath({ d, delay }: Props) {
	const animatedProps = useDrawPathAnimation(delay);

	return (
		<AnimatedPath
			d={d}
			fill="none"
			stroke={SPLASH_COLORS.primary}
			strokeWidth={2.2}
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeDasharray={`${SPLASH_STROKE_LENGTH} ${SPLASH_STROKE_LENGTH}`}
			animatedProps={animatedProps}
		/>
	);
}
