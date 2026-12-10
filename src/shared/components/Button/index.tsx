import { ActivityIndicator, Pressable, PressableProps } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme";
import { AppText } from "../AppText";

interface ButtonProps extends Omit<PressableProps, 'style'> {
	title: string;
    variant?: 'primary' | 'secondary' | 'outline';
	accessibilityLabel: string;
    loading?: boolean;
}

export function Button({ title, onPress, variant = 'primary', accessibilityLabel, loading = false, disabled = false, ...rest }: ButtonProps) {
    const isDisabled = disabled || loading;

	return (
		<Pressable
            onPress={onPress}
            disabled={isDisabled}
            accessibilityRole='button'
			accessibilityLabel={accessibilityLabel ?? title}
            accessibilityState={{
                disabled: isDisabled, 
                busy: loading
            }}
            style={({ pressed }) => [
				styles.button,
				variant === 'primary'
					? styles.primary
					: variant === 'secondary'
						? styles.secondary
						: styles.outline,
				isDisabled && styles.disabled,
				pressed && !isDisabled && styles.pressed,
			]}
            {...rest}
        >
            {loading ? (
                <ActivityIndicator
                    color={
                        variant === 'primary'
                            ? colors.white
                            : colors.primary
                    }
                />
            ) : (
                <AppText
					variant="subtitle"
					color={variant === 'primary' ? colors.white : colors.primary}
					style={styles.text}
				>
					{title}
				</AppText>
            )}
        </Pressable>
	);
}