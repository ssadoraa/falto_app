import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';

import {
	CourierPrime_400Regular,
	CourierPrime_700Bold,
	CourierPrime_400Regular_Italic,
	CourierPrime_700Bold_Italic,
} from '@expo-google-fonts/courier-prime';

export default function RootLayout() {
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
		<Stack
			screenOptions={{
				headerShown: false,
			}}
		/>
	);
}