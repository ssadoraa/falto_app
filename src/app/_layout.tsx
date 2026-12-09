import { useState, useEffect } from 'react';
import { View } from 'react-native';
import { SplashScreen, Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { AuthProvider } from '@/providers/AuthProvider';
import { AnimatedSplash } from '@/features/splash/components/AnimatedSplash';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [splashDone, setSplashDone] = useState(false);

	const [fontsLoaded] = useFonts({
		Inter_400Regular,
		Inter_500Medium,
		Inter_600SemiBold,
		Inter_700Bold,
	});

	useEffect(() => {
		if (fontsLoaded)
			SplashScreen.hideAsync();
	}, [fontsLoaded]);

	if (!fontsLoaded)
		return null;

	return (
		<AuthProvider>
			<View style={{ flex: 1 }}>
				<Stack screenOptions={{ headerShown: false }}/>
				{!splashDone && (<AnimatedSplash onFinish={() => setSplashDone(true)}/>)}
			</View>
		</AuthProvider>
	);
}