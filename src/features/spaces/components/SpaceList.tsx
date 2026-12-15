import { useEffect } from "react";
import { FlatList, Pressable, View } from "react-native";
import { AppText } from "@/shared/components/AppText";
import { useListSpaces } from "../hooks/useListSpaces";
import { useRouter } from "expo-router";
import { useActiveSpace } from "@/shared/hooks/useActiveSpace";

export function SpaceList() {
	const router = useRouter();
	const { setActiveSpace, error: errorActive } = useActiveSpace();
	const { spaces, list: listSpaces, isLoading, error } = useListSpaces();

	useEffect(() => {
		void listSpaces();
	}, []);

	return (
		<View>
			<AppText variant="title">Listar Espaços</AppText>

			{isLoading && <AppText>Carregando...</AppText>}

			{error && <AppText>{error}</AppText>}

			<FlatList
				data={spaces}
				keyExtractor={(item, index) => String(item.id ?? index)}
				renderItem={({ item }) => (
					<Pressable
						onPress={async () => {
							try {
								await setActiveSpace(item.id);
								router.replace({
									pathname: "/spaces/[spaceId]",
									params: { spaceId: item.id }
								});
							} catch {}
						}}
					>
						<AppText>{item.name}</AppText>
					</Pressable>
				)}
				/>
			{errorActive && <AppText>{errorActive}</AppText>}
		</View>
	);
}