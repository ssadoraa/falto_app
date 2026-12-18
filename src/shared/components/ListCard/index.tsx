import { View } from "react-native";
import { AppText } from "../AppText";
import { formatShortDate } from "@/shared/utils/formatDate";
import { styles } from "./styles";
import { ListStatus } from "@/features/lists/types/listStatusType";

type ListCardProps = {
	name: string;
	date: string | null;
	qtd: number;
	status: ListStatus;
};

const statusConfig = {
	[ListStatus.active]: {
		label: "Ativa",
		badge: styles.statusActive,
		text: styles.statusActiveText,
	},
	[ListStatus.completed]: {
		label: "Concluída",
		badge: styles.statusCompleted,
		text: styles.statusCompletedText,
	},
	[ListStatus.transferred]: {
		label: "Transferida",
		badge: styles.statusTransferred,
		text: styles.statusTransferredText,
	},
	[ListStatus.closed_incomplete]: {
		label: "Encerrada com pendências",
		badge: styles.statusIncomplete,
		text: styles.statusIncompleteText,
	},
};

export function ListCard({ name, date, qtd, status }: ListCardProps) {
	const itemsLabel = `${qtd} ${qtd === 1 ? "item" : "itens"}`;

	const metaText = date
		? `${formatShortDate(date)} · ${itemsLabel}`
		: itemsLabel;

	const currentStatus = statusConfig[status];

	return (
		<View style={styles.card}>
			<View style={styles.info}>
				<AppText variant="caption" numberOfLines={1} style={styles.name} >
					{name}
				</AppText>

				<AppText variant="small" color="secondary" numberOfLines={1} >
					{metaText}
				</AppText>
			</View>

			<View style={[styles.statusBadge, currentStatus.badge]}>
				<AppText variant="small" style={[styles.statusText, currentStatus.text]} >
					{currentStatus.label}
				</AppText>
			</View>
		</View>
	);
}