import { View, TextInput, TextInputProps } from 'react-native';
import { colors } from '@/theme';
import { styles } from './styles';
import { AppText } from '../AppText';

interface InputProps extends TextInputProps {
	label: string;
	error?: string;
}

export function Input({ label, error, style, ...rest }: InputProps) {
	return (
		<View style={styles.container}>
			<AppText variant='caption' style={styles.label}>
				{label}
			</AppText>

			<TextInput
				style={[
					styles.input,
					error && styles.inputError,
					style,
				]}
				placeholderTextColor={colors.textSecondary}
				accessibilityLabel={label}
				{...rest}
			/>

			{error ? (
				<AppText variant='small' color={colors.error} style={styles.inputError}>
					{error}
				</AppText>
			) : null}
		</View>
	);
}