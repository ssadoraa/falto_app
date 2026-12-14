import { ActivityIndicator, View } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme";

export function LoadingSpinner() {
	return (
		<View style={styles.container}>
			<ActivityIndicator color={colors.primary} size='large'  />
		</View>
	);
}