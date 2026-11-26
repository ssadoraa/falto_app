
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { colors } from '@/theme';
import { styles } from './styles';

interface InputProps extends TextInputProps {
	label: string;
	error?: string;
}

export function Input({ label, error, style, ...rest }: InputProps) {
	return (
		<View style={styles.container}>
			<Text style={styles.label}>
				{label}
			</Text>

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
				<Text style={styles.errorText}>
					{error}
				</Text>
			) : null}
		</View>
	);
}