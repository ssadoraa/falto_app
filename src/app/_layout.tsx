import { useState, useEffect } from 'react';
import { View } from 'react-native';
import { SplashScreen, Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold } from "@expo-google-fonts/plus-jakarta-sans";
import { AuthProvider } from '@/providers/AuthProvider';
import { AnimatedSplash } from '@/features/splash/components/AnimatedSplash';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [splashDone, setSplashDone] = useState(false);

	const [fontsLoaded] = useFonts({
		PlusJakartaSans_400Regular,
		PlusJakartaSans_500Medium,
		PlusJakartaSans_600SemiBold,
		PlusJakartaSans_700Bold,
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
				{/*{!splashDone && (<AnimatedSplash onFinish={() => setSplashDone(true)}/>)}*/}
			</View>
		</AuthProvider>
	);
}