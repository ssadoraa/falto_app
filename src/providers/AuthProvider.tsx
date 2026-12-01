import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { AuthContextData } from "../features/auth/types/authTypes";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/services/supabase/supabase";
import { signOut } from "@/features/auth/services/authService";

type AuthProviderProps = {
	children: ReactNode;
}

export const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {

	const [user, setUser] = useState<User | null>(null);
	const [session, setSession] = useState<Session | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	
	useEffect(() => {
		const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
			setSession(session)
			setUser(session?.user ?? null)
			
			if (event === "INITIAL_SESSION") 
				setIsLoading(false)
		})
		
		return () => {
			subscription.unsubscribe()
		}
		
	}, [])
	
	const isAuthenticated = user !== null;

	async function handleSignOut() {
		await signOut()
	}

	return (
		<AuthContext.Provider
			value={
				{
					user,
					session,
					isLoading,
					isAuthenticated,
					signOut: handleSignOut
				}
			}
		>
			{children}
		</AuthContext.Provider>
	)

}