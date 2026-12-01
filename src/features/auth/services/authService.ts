import { supabase } from "@/services/supabase/supabase";
import type { LoginCredentials, RegisterCredentials } from "../types/authTypes";

export async function signUp(credentials: RegisterCredentials) {
	
    const { data, error } = await supabase.auth.signUp({
		email: credentials.email,
		password: credentials.password,
		options: {
			data: {
				full_name: credentials.full_name
			}
		}
	});

	if (error)
		throw error

	return data;
}

export async function signIn(credentials: LoginCredentials) {
	
    const { data, error } = await supabase.auth.signInWithPassword({
		email: credentials.email,
		password: credentials.password,
	});

	if (error)
		throw error

	return data;
}

export async function signOut() {
	
    const { error } = await supabase.auth.signOut();

	if (error)
		throw error
}
