import React, { useState } from "react";
import {
    Alert,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async () => {
        try {
            setLoading(true);
            const response = await fetch("http://192.168.0.14:8080/user/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, name }),
            });
            if (!response.ok) throw new Error("Registration failed");

            Alert.alert("Registration Successful!", "You can now log in.");
            router.replace("/auth/login");
        } catch (error) {
            Alert.alert("Error", "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-black">
            <ImageBackground
                source={require("../../assets/const/3289.jpg")}
                className="flex-1"
                imageStyle={{ resizeMode: "cover" }}
            >
                <View className="absolute inset-0 bg-black/60" />

                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                    className="flex-1"
                >
                    <View className="flex-1 justify-center px-6">
                        <View className="rounded-3xl bg-white/10 border border-white/15 p-6">
                            <Text className="text-white text-2xl font-bold text-center mb-1">
                                Create account
                            </Text>
                            <Text className="text-white/70 text-center mb-6">
                                Join and start saving movies
                            </Text>

                            <View className="mb-4">
                                <Text className="text-white/80 mb-2">Name</Text>
                                <TextInput
                                    value={name}
                                    onChangeText={setName}
                                    placeholder="Your name"
                                    placeholderTextColor="#cbd5e1"
                                    className="h-12 px-4 rounded-xl bg-white/10 text-white border border-white/15"
                                    selectionColor={"#facc15"}
                                    autoCapitalize="words"
                                />
                            </View>

                            <View className="mb-4">
                                <Text className="text-white/80 mb-2">Email</Text>
                                <TextInput
                                    value={email}
                                    onChangeText={setEmail}
                                    placeholder="you@example.com"
                                    placeholderTextColor="#cbd5e1"
                                    className="h-12 px-4 rounded-xl bg-white/10 text-white border border-white/15"
                                    selectionColor={"#facc15"}
                                    autoCapitalize="none"
                                    keyboardType="email-address"
                                />
                            </View>

                            <View className="mb-2">
                                <Text className="text-white/80 mb-2">Password</Text>
                                <TextInput
                                    value={password}
                                    onChangeText={setPassword}
                                    placeholder="••••••••"
                                    placeholderTextColor="#cbd5e1"
                                    className="h-12 px-4 rounded-xl bg-white/10 text-white border border-white/15"
                                    selectionColor={"#facc15"}
                                    secureTextEntry
                                />
                            </View>

                            <TouchableOpacity
                                onPress={handleRegister}
                                disabled={loading}
                                className="mt-5 rounded-2xl py-3.5 items-center justify-center border border-yellow-400 bg-yellow-400/90"
                                activeOpacity={0.9}
                            >
                                {loading ? (
                                    <ActivityIndicator />
                                ) : (
                                    <Text className="text-[#151312] text-lg font-extrabold">
                                        Create account
                                    </Text>
                                )}
                            </TouchableOpacity>

                            <View className="mt-4 items-center">
                                <Text className="text-white/70">
                                    Already have an account?{" "}
                                    <Text
                                        className="text-yellow-300 font-semibold"
                                        onPress={() => router.replace("/auth/login")}
                                    >
                                        Log in
                                    </Text>
                                </Text>
                            </View>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </ImageBackground>
        </SafeAreaView>
    );
}
