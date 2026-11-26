import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg from 'react-native-svg';
import { DrawPath } from './DrawPath';
import { useSplashAnimation } from '../hooks/useSplashAnimation';
import { splashStyles as styles } from '../styles/splash.styles';

type Props = {
	onFinish: () => void;
};

export function AnimatedSplash({ onFinish }: Props) {
	const {
		rootStyle,
		tileStyle,
		ringStyle,
		wordStyle,
		tagStyle,
	} = useSplashAnimation({ onFinish });

	return (
		<Animated.View style={[styles.root, rootStyle]}>
			<View style={styles.center}>
				<View style={styles.logoBox}>
					<Animated.View style={[styles.ring, ringStyle]} />

					<Animated.View style={[styles.tile, tileStyle]}>
						<Svg width={64} height={64} viewBox="0 0 24 24">
							<DrawPath d="M5 7l2 2 3-3" delay={750} />
							<DrawPath d="M5 15l2 2 3-3" delay={1050} />
							<DrawPath d="M13 8h6" delay={1300} />
							<DrawPath d="M13 16h6" delay={1500} />
						</Svg>
					</Animated.View>
				</View>

				<Animated.Text style={[styles.word, wordStyle]}>
					Faltô
				</Animated.Text>

				<Animated.Text style={[styles.tag, tagStyle]}>
					Faltou em casa? Anota aí.
				</Animated.Text>
			</View>
		</Animated.View>
	);
}
