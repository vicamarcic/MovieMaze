import { Stack } from "expo-router";
import "./globals.css";
import { StatusBar } from "react-native";

export default function RootLayout() {
    return (
        <>
            <StatusBar hidden />
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="movies/[id]" options={{ headerShown: false }} />

                <Stack.Screen
                    name="auth"
                    options={{ headerShown: false, gestureEnabled: false }}
                />
            </Stack>
        </>
    );
}