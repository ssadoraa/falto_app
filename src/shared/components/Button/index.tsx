import { ActivityIndicator, Pressable, PressableProps } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme";
import { AppText } from "../AppText";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "default" | "small";

interface ButtonProps extends Omit<PressableProps, "style"> {
	title: string;
	variant?: ButtonVariant;
	size?: ButtonSize;
	accessibilityLabel?: string;
	loading?: boolean;
}

export function Button({ title, onPress, variant = "primary", size = "default", accessibilityLabel, loading = false, disabled = false, ...rest }: ButtonProps) {
	const isDisabled = disabled || loading;
	const indicatorColor = variant === "primary" ? colors.white : colors.primary;

	return (
		<Pressable
			onPress={onPress}
			disabled={isDisabled}
			accessibilityRole="button"
			accessibilityLabel={accessibilityLabel ?? title}
			accessibilityState={{
				disabled: isDisabled,
				busy: loading,
			}}
			style={({ pressed }) => [
				styles.button,
				styles[variant],
				size === "small" ? styles.buttonSmall : styles.buttonDefault,
				isDisabled && styles.disabled,
				pressed && !isDisabled && styles.pressed,
			]}
			{...rest}
		>
			{loading ? (
				<ActivityIndicator
					size={size === "small" ? "small" : undefined}
					color={indicatorColor}
				/>
			) : (
				<AppText
					variant={size === "small" ? "caption" : "subtitle"}
					color={indicatorColor}
					style={[styles.text, size === "small" && styles.textSmall]}
				>
					{title}
				</AppText>
			)}
		</Pressable>
	);
}