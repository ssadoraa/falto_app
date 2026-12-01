import { useState } from 'react';
import { View } from 'react-native';
import { SplashScreen, Stack } from 'expo-router';
import { useFonts } from 'expo-font';

import {
	CourierPrime_400Regular,
	CourierPrime_700Bold,
	CourierPrime_400Regular_Italic,
	CourierPrime_700Bold_Italic,
} from '@expo-google-fonts/courier-prime';

import { AnimatedSplash } from '@/features/splash';
import { AuthProvider } from '@/providers/AuthProvider';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	
    const [splashDone, setSplashDone] = useState(false);

	const [fontsLoaded] = useFonts({
		CourierPrime_400Regular,
		CourierPrime_700Bold,
		CourierPrime_400Regular_Italic,
		CourierPrime_700Bold_Italic,
	});

	if (!fontsLoaded) {
		return null;
	}

	return (
		<View style={{ flex: 1 }} onLayout={() => SplashScreen.hideAsync()}>
            <AuthProvider>
			    <Stack screenOptions={{ headerShown: false }} />
            </AuthProvider>
			{!splashDone && <AnimatedSplash onFinish={() => setSplashDone(true)} />}
		</View>
	);
}