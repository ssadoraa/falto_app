import { supabase } from "@/services/supabase";
import { Platform } from 'react-native'

export async function sendPasswordRecoveryEmail(email: string) {

	const { error } = await supabase.auth.resetPasswordForEmail(email, {
		redirectTo: (Platform.OS !== 'web') ? "falto://reset-password" : "http://localhost:8081/reset-password"
	});

	if (error)
		throw error;	
}