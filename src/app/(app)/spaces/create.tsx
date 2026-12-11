import { InviteCodeForm } from "@/features/spaces/components/InviteCodeForm";
import { SpaceForm } from "@/features/spaces/components/SpaceForm";
import { AppText } from "@/shared/components/AppText";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Separator } from "@/shared/components/Separator";
import { colors } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function SpaceFormScreen() {
	const router = useRouter();

	const handleOpenSpace = (spaceId: string) => {
		router.push({
			pathname: "/spaces/[spaceId]",
			params: { spaceId },
		});
	};

	return (
		<ScreenContainer scrollable avoidKeyboard>
			<View style={{ gap: 24 }}>
				<View style={{ gap: 4 }}>
					<View
						style={{
							backgroundColor: colors.primary,
							borderRadius: 14,
							padding: 8,
							width: 40,
							height: 40,
							alignItems: "center",
							justifyContent: "center",
							marginBottom: 4,
						}}
					>
						<Ionicons name="home-outline" size={22} color={colors.white} />
					</View>

					<AppText variant="heading">
						Vamos começar!
					</AppText>
	
					<AppText variant="caption" color={colors.textSecondary}>
						Organize suas listas e compartilhe tudo com outras pessoas.
					</AppText>
				</View>

				<SpaceForm />

				<Separator text="ou" />

				<InviteCodeForm onSuccess={handleOpenSpace} />
			</View>
		</ScreenContainer>
	)
};