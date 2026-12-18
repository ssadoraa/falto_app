import { AppText } from '@/shared/components/AppText';
import { formatDateTime } from '@/shared/utils/formatDate';
import { View, StyleSheet } from 'react-native';
import { colors } from '@/theme';
import { Button } from '@/shared/components/Button';

interface CurrentListCardProps {
	id: string;
	listName: string;
	updatedAt: string;
}

export function CurrentListCard({ id, listName, updatedAt }: CurrentListCardProps) {
	const handlePush = (listId: string) => {

	};

	return (
		<View style={styles.card}>
			<AppText variant="small" style={styles.eyebrow}>LISTA ATUAL</AppText>

			<AppText variant="title" color={colors.white} style={{ marginTop: 2 }} numberOfLines={2}>
				{listName}
			</AppText>

			<AppText variant="small" style={styles.subtitle}>
				Atualizada em {formatDateTime(updatedAt)}
			</AppText>

			<Button
				variant='secondary'
				title='Continuar Lista'
				accessibilityRole="button"
				accessibilityLabel="Continuar Lista"
				onPress={() => handlePush(id)}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: colors.primary,
		borderRadius: 24,
		padding: 20,
		gap: 6,
	},

	eyebrow: {
		color: colors.white,
		opacity: 0.85,
		letterSpacing: 1.2,
		textTransform: 'uppercase',
	},

	subtitle: {
		opacity: 0.85,
		marginBottom: 8,
		color: colors.white
	}
});
