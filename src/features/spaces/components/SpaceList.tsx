import { useEffect } from "react";
import { FlatList, Text, View } from "react-native";
import { AppText } from "@/shared/components/AppText";
import { useListSpaces } from "../hooks/useListSpaces";

export function SpaceList() {
	const { spaces, list: listSpaces, isLoading, error } = useListSpaces();

	useEffect(() => {
		void listSpaces();
	}, []);

	return (
		<View>
			<AppText variant="title">Listar Espaços</AppText>

			{isLoading && <Text>Carregando...</Text>}

			{error && <Text>{error}</Text>}

			<FlatList
				data={spaces}
				keyExtractor={(item, index) => item.id ?? String(index)}
				renderItem={({ item }) => <AppText>{item.name}</AppText>}
			/>
		</View>
	);
}