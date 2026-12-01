import { Session, User } from "@supabase/supabase-js";

export type LoginCredentials = {
	email: string;
	password: string;
}

export type RegisterCredentials = {
	email: string;
	password: string;
	full_name: string;
}

export type AuthContextData = {
	user: User | null;
	session: Session | null;
	isLoading: boolean;
	isAuthenticated: boolean;
	signOut: () => Promise<void>;
}