import { colors } from '@/theme';
import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleProp, View, ViewStyle } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { styles } from './styles';

interface ScreenContainerProps {
	children: React.ReactNode;
	scrollable?: boolean;
	avoidKeyboard?: boolean;
	edges?: Edge[];
	noPadding?: boolean;
	style?: StyleProp<ViewStyle>;
	contentContainerStyle?: StyleProp<ViewStyle>;
	statusBarStyle?: 'light-content' | 'dark-content';
}

export function ScreenContainer({
	children,
	scrollable = false,
	avoidKeyboard = false,
	edges = ['top', 'bottom'],
	noPadding = false,
	style,
	contentContainerStyle,
	statusBarStyle = 'dark-content',
}: ScreenContainerProps) {
	const baseContentStyle: ViewStyle = {
		paddingHorizontal: noPadding ? 0 : 16,
		paddingTop: noPadding ? 0 : 24,
	};

	const content = scrollable ? (
		<ScrollView
			style={styles.flex}
			contentContainerStyle={[
				styles.scrollContent,
				baseContentStyle,
				contentContainerStyle,
			]}
			keyboardShouldPersistTaps="handled"
			showsVerticalScrollIndicator={false}
		>
			{children}
		</ScrollView>
	) : (
		<View
			style={[
				styles.flex,
				baseContentStyle,
				contentContainerStyle,
			]}
		>
			{children}
		</View>
	);

	const wrappedWithKeyboard = avoidKeyboard ? (
		<KeyboardAvoidingView
			style={styles.flex}
			behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
		>
			{content}
		</KeyboardAvoidingView>
	) : (
		content
	);

	return (
		<SafeAreaView edges={edges} style={[styles.safeArea, {backgroundColor: colors.background}, style]}>
			<StatusBar barStyle={statusBarStyle} />
			{wrappedWithKeyboard}
		</SafeAreaView>
	);
}