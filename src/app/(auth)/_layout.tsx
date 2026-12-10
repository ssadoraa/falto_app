import { useAuth } from "@/features/auth/hooks/useAuth";
import { Redirect, Stack } from "expo-router";

export default function AuthLayout() {

    const { isLoading, isAuthenticated } = useAuth();

    if (isLoading)
        return null;

    if (isAuthenticated){
        return <Redirect href="/(app)" />
    }

    return (
		<Stack screenOptions={{ headerShown: false }}/>
	);
}