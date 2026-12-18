import { FlatList, View } from "react-native";
import { List } from "../types/listsType";
import { ListCard } from "@/shared/components/ListCard";
import { AppText } from "@/shared/components/AppText";

interface HistoryListCardProps {
	lists: List[];
}

export function HistoryListSection({ lists }: HistoryListCardProps) {
	return (
		<View>
			<AppText variant="caption" style={{ marginBottom: 12 }}>
				Anteriores
			</AppText>

			<FlatList
				scrollEnabled={false}
				contentContainerStyle={{ gap: 12 }}
				data={lists}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => {
					const qtdItens = 6;

					return (
						<ListCard
							name={item.list_name}
							date={item.finished_at}
							qtd={qtdItens}
							status={item.status}
						/>
					);
				}}
			/>
		</View>
	);
}