import { ActivityIndicator, Pressable, PressableProps, Text } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme";


interface ButtonProps extends Omit<PressableProps, 'style'> {
	title: string;
    variant?: 'primary' | 'secondary';
    loading?: boolean;
}

export function Button({ title, onPress, variant = 'primary', loading = false, disabled = false, ...rest }: ButtonProps) {
    const isDisabled = disabled || loading;

	return (
		<Pressable
            onPress={onPress}
            disabled={isDisabled}
            accessibilityRole='button'
            accessibilityState={{
                disabled: isDisabled, 
                busy: loading
            }}
            style={({ pressed }) => [
                styles.button,
                variant === 'primary'
                    ? styles.primary
                    : styles.secondary,
                isDisabled ? styles.disabled : null,
                pressed && !isDisabled ? styles.pressed : null,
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
                <Text
                    style={[
                      styles.text,
                      variant === 'primary'
                        ? styles.primaryText
                        : styles.secondaryText  
                    ]}
                >
                    {title}
                </Text>
            )}
        </Pressable>
	);
}