import { Pressable } from "react-native";
import { styles } from "./styles";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import { colors } from "@/theme";

export function BackButton() {
	const router = useRouter();

	function handlePress() {
		if (router.canGoBack()) router.back();
	}

	return (
		<Pressable
			onPress={handlePress}
			hitSlop={12}
			accessibilityRole="button"
			accessibilityLabel="Voltar"
			style={styles.button}
		>
			<Ionicons name="arrow-back" size={20} color={colors.primary}/>
		</Pressable>
	);
}