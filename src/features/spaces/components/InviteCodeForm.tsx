import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useJoinSpace } from "../hooks/useJoinSpace";
import { View } from "react-native";
import { AppText } from "@/shared/components/AppText";
import { colors } from "@/theme";
import { Input } from "@/shared/components/Input";
import { Button } from "@/shared/components/Button";
import { Ionicons } from "@expo/vector-icons";
import { InviteCodeFormData, inviteCodeSchema } from "../schemas/inviteCodeSchema";

type InviteCodeFormProps = {
	onSuccess: (spaceId: string) => void;
}

export function InviteCodeForm({ onSuccess }: InviteCodeFormProps) {
	const { control, handleSubmit, reset } = useForm<InviteCodeFormData>({
		resolver: zodResolver(inviteCodeSchema),
		defaultValues: {
			inviteCode: ""
		},
		mode: "onBlur",
	});

	const { join: joinSpace, isLoading, error } = useJoinSpace();

	const onSubmit = async (data: InviteCodeFormData) => {
		const spaceId = await joinSpace(data.inviteCode);

		if (spaceId) {
			reset();
			onSuccess(spaceId);
		}
	};

	const handleJoin = () => {
		handleSubmit(onSubmit)();
	};

	return (
		<View style={{ gap: 20, paddingVertical: 8 }}>
			<View style={{ gap: 8 }}>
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

				<AppText variant="title">Entre em um espaço</AppText>

				<AppText variant="caption" color={colors.textSecondary}>
					Digite o código de convite que alguém compartilhou com você para participar de um espaço.
				</AppText>
			</View>

			<Controller
				control={control}
				name="inviteCode"
				render={({ field: { onChange, onBlur, value }, fieldState: { error: inviteError } }) => (
					<Input
						label="Já tem um convite?"
						placeholder="Ex.: KJF-4462"
						onChangeText={(text) => onChange(text.toUpperCase())}
						onBlur={onBlur}
						value={value}
						error={inviteError?.message}
						autoCapitalize="characters"
						autoCorrect={false}
					/>
				)}
			/>

			{error && (<AppText variant="caption" color={colors.error}>{error}</AppText>)}

			<Button
				title="Entrar"
				accessibilityLabel="Entrar"
				variant="outline"
				onPress={handleJoin}
				loading={isLoading}
			/>
		</View>
	);
}