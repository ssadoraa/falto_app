import { useListSpaceLists } from "../hooks/useListSpaceLists";
import { ListStatus } from "../types/listStatusType";
import { useEffect } from "react";
import { View } from "react-native";
import { LoadingSpinner } from "@/shared/components/LoadingSpinner";
import { AppText } from "@/shared/components/AppText";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Separator } from "@/shared/components/Separator";
import { SpaceSelect } from "@/features/spaces/components/SpaceSelect";
import { CurrentListCard } from "./CurrentListCard";
import { HistoryListSection } from "./HistoryListSection";

export function SpaceListsList() {
	const { spaceLists, list: listSpaceLists, isLoading, error } = useListSpaceLists();

	useEffect(() => {
		void listSpaceLists();
	}, [listSpaceLists]);

	const activeList = spaceLists.find((sp) => sp.status === ListStatus.active);
	const otherLists = spaceLists.filter((sp) => sp.status !== ListStatus.active);
	const hasOtherLists = otherLists.length > 0;

	return (
		<ScreenContainer avoidKeyboard scrollable>
			<View style={{ paddingTop: 16, paddingBottom: 32, gap: 24 }}>
				<View style={{ gap: 8 }}>
					<AppText variant="title">Minhas listas</AppText>
					<SpaceSelect />
				</View>

				{isLoading ? (
					<LoadingSpinner testID="space-lists-loading-spinner" />
				) : error ? (
					<AppText>{error}</AppText>
				) : (
					<View style={{ gap: 20 }}>
						{activeList ? (
							<CurrentListCard
								id={activeList.id}
								listName={activeList.list_name}
								updatedAt={activeList.updated_at}
							/>
						) : (
							<View style={{ gap: 8 }} testID="empty-active-list-state" >
								<AppText variant="subtitle">Nenhuma lista ativa</AppText>
								<AppText>Este espaço ainda não possui uma lista ativa.</AppText>
							</View>
						)}

						{hasOtherLists && (
							<View style={{ gap: 16 }}>
								<Separator text="" />
								<HistoryListSection lists={otherLists} />
							</View>
						)}
					</View>
				)}
			</View>
		</ScreenContainer>
	);
}