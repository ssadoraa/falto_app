
import { Text, TextProps } from 'react-native';
import { colors } from '@/theme';
import { styles } from './styles';
interface AppTextProps extends TextProps {
	variant?: 'heading' | 'title' | 'subtitle' | 'sectionTitle' | 'body' | 'caption' | 'small';
	color?: string;
}

export function AppText({ variant = 'body', color = colors.text, style, ...rest }: AppTextProps) {
	return (
		<Text
			style={[
				styles[variant],
				{ color },
				style,
			]}
			{...rest}
		/>
	);
}