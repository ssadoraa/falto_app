import { ActivityIndicator, View, type ViewProps } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme";

type LoadingSpinnerProps = {
	testID?: ViewProps["testID"];
};

export function LoadingSpinner({ testID }: LoadingSpinnerProps) {
	return (
		<View style={styles.container} testID={testID}>
			<ActivityIndicator color={colors.primary} size="large" />
		</View>
	);
}