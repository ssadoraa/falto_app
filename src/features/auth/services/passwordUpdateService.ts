import { supabase } from "@/services/supabase";

export async function updatePassword(newPassword: string) {

	const { error } = await supabase.auth.updateUser({
		password: newPassword
	})

	if (error)
		throw error;	
}