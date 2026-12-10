import { View, ActivityIndicator } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { styles } from './style'
import { AppText } from '../AppText'
import { Button } from '../Button'

type FeedbackVariant = 'loading' | 'success' | 'error'

interface FeedbackCardProps {
	variant: FeedbackVariant
	title: string
	description?: string
	actionLabel?: string
	onAction?: () => void
}

const VARIANT_CONFIG = {
	loading: {
		backgroundColor: '#F4F6F9',
		borderColor: '#E2E8F0',
		iconBg: '#E2E8F0',
		accentColor: '#475569',
		iconName: null,
	},
	success: {
		backgroundColor: '#F0FDF4',
		borderColor: '#BBF7D0',
		iconBg: '#DCFCE7',
		accentColor: '#15803D',
		iconName: 'checkmark-circle' as const,
	},
	error: {
		backgroundColor: '#FEF2F2',
		borderColor: '#FECACA',
		iconBg: '#FEE2E2',
		accentColor: '#B91C1C',
		iconName: 'alert-circle' as const,
	},
}

export function FeedbackCard({
	variant,
	title,
	description,
	actionLabel,
	onAction,
}: FeedbackCardProps) {
	const config = VARIANT_CONFIG[variant]

	return (
		<View
			style={[
				styles.card,
				{
					backgroundColor: config.backgroundColor,
					borderColor: config.borderColor,
				},
			]}
			accessibilityRole={variant === 'error' ? 'alert' : 'text'}
			accessibilityLiveRegion="polite"
		>
			<View style={[styles.iconBadge, { backgroundColor: config.iconBg }]}>
				{variant === 'loading' ? (
					<ActivityIndicator size="small" color={config.accentColor} />
				) : config.iconName ? (
					<Ionicons name={config.iconName} size={22} color={config.accentColor} />
				) : null}
			</View>

			<View style={styles.textGroup}>
				<AppText style={[styles.title, { color: config.accentColor }]}>
					{title}
				</AppText>

				{description ? (
					<AppText style={styles.description}>{description}</AppText>
				) : null}
			</View>

			{actionLabel && onAction ? (
				<Button
					title={actionLabel}
					accessibilityLabel={actionLabel}
					onPress={onAction}
				/>
			) : null}
		</View>
	)
}

