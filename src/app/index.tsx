import { useAuth } from '@/features/auth/hooks/useAuth';
import { Redirect } from 'expo-router';

export default function Index() {
	
	const { isLoading, isAuthenticated } = useAuth();

	if (isLoading)
		return null;
	
	if (!isAuthenticated)
		return <Redirect href="/(auth)/login" />;
	
	return <Redirect href="/(tabs)" />;
}