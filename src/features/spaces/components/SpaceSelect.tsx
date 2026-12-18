import { useActiveSpace } from "@/shared/hooks/useActiveSpace";
import { useListSpaces } from "../hooks/useListSpaces";
import { LoadingSpinner } from "@/shared/components/LoadingSpinner";
import { AppText } from "@/shared/components/AppText";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Modal, Pressable, StyleSheet, View} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme";

export function SpaceSelect() {
	const router = useRouter();

	const { spaces, list, isLoading, error } = useListSpaces();
	const { activeSpaceId, setActiveSpace, error: errorActive } = useActiveSpace();
	const [openModal, setOpenModal] = useState(false);

	useEffect(() => {
		void list();
	}, []);

	const selectedSpace = spaces.find((sp) => sp.id === activeSpaceId);

	const handleSelect = async (itemId: string) => {
		if (activeSpaceId === itemId) {
			setOpenModal(false);
			return;
		}

		try {
			await setActiveSpace(itemId);
			router.setParams({ spaceId: itemId });
			setOpenModal(false);
		} catch {}
	};

	return (
		<View style={{ alignSelf: "flex-start" }}>
			<Pressable
				accessibilityRole="button"
				accessibilityLabel="Selecionar espaço"
				accessibilityState={{ expanded: openModal }}
				onPress={() => setOpenModal(true)}
				style={styles.selectButton}
			>
				<AppText variant='caption' color={colors.text}>
					{selectedSpace?.name ?? "Selecione um espaço"}
				</AppText>

				<AppText variant='body' color={colors.textSecondary}><Ionicons name='arrow-down' size={14} /></AppText>
			</Pressable>

			{error && (<AppText>{error}</AppText>)}

			<Modal
				animationType="fade"
				transparent
				visible={openModal}
				statusBarTranslucent
				onRequestClose={() => setOpenModal(false)}
			>
				<View style={{ flex: 1, justifyContent: "flex-end" }}>
					<Pressable
						style={styles.backdrop}
						onPress={() => setOpenModal(false)}
						accessibilityLabel="Fechar seleção de espaços"
					/>

					<View style={styles.sheet}>
						<View style={styles.sheetHeader}>
							<AppText variant='sectionTitle' color={colors.text}>Selecione um espaço</AppText>
							<Pressable
								style={styles.closeButton}
								onPress={() => setOpenModal(false)}
								hitSlop={12}
								accessibilityRole="button"
							>
								<AppText variant='caption' color={colors.textSecondary}>Fechar</AppText>
							</Pressable>
						</View>

						{isLoading && (<LoadingSpinner testID="spaces-loading-spinner" />)}

						{errorActive && (<AppText>{errorActive}</AppText>)}

						{!isLoading && (
							<FlatList
								style={{ flexGrow: 0, maxHeight: 400 }}
								contentContainerStyle={{ gap: 10, paddingBottom: 8 }}
								data={spaces}
								keyExtractor={(item) => item.id}
								keyboardShouldPersistTaps="handled"
								renderItem={({ item }) => {
									const isSelected = item.id === activeSpaceId;

									return (
										<Pressable
											accessibilityRole="button"
											accessibilityState={{selected: isSelected}}
											onPress={() => handleSelect(item.id)}
											style={[ styles.spaceOption, isSelected && styles.selectedOption ]}
										>
											<AppText
												variant='body' color={colors.text}
												style={isSelected && styles.selectedOptionText}
											>
												{item.name}
											</AppText>

											{isSelected && (
												<Ionicons name='checkmark' size={20} color={colors.primary} />
											)}
										</Pressable>
									);
								}}
							/>
						)}
					</View>
				</View>
			</Modal>
		</View>
	);
}

const styles = StyleSheet.create({
	selectButton: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		alignSelf: "flex-start",
		gap: 8,
		paddingHorizontal: 12,
		paddingVertical: 8,
		backgroundColor: colors.white,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: 24,
	},

	backdrop: {
		...StyleSheet.absoluteFill,
		backgroundColor: colors.black35,
	},

	sheet: {
		width: "100%",
		maxHeight: "70%",
		backgroundColor: colors.background,
		borderTopLeftRadius: 24,
		borderTopRightRadius: 24,
		paddingTop: 24,
		paddingHorizontal: 20,
		paddingBottom: 32,
		elevation: 12,
	},

	sheetHeader: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		marginBottom: 20,
	},

	closeButton: {
		paddingHorizontal: 12,
		paddingVertical: 8,
		borderRadius: 20,
		backgroundColor: colors.white,
		borderWidth: 1,
		borderColor: colors.border,
	},

	spaceOption: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 16,
		paddingVertical: 16,
		backgroundColor: colors.white,
		borderRadius: 14,
		borderWidth: 1,
		borderColor: colors.border,
	},

	selectedOption: {
		borderColor: colors.borderFocused,
		backgroundColor: colors.primaryLight,
	},

	selectedOptionText: {
		color: colors.primary,
	}
});
