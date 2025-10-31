import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ImageBackground } from 'react-native';
import { useRouter, useNavigation } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Dialog from 'react-native-dialog';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [dialogVisible, setDialogVisible] = useState(false);
    const [loginAttempts, setLoginAttempts] = useState(0);
    const router = useRouter();
    const navigation = useNavigation();

    React.useEffect(() => {
        navigation.setOptions({
            headerShown: false,
        });
    }, [navigation]);

    const handleLogin = async () => {
        if (loginAttempts >= 3) {
            setDialogVisible(true);
            return;
        }
        try {
            const response = await fetch('http://192.168.0.14:8080/user/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({email, password}),
            });

            if (!response.ok) {
                throw new Error('Login failed');
            }

            const data = await response.json();

            await AsyncStorage.setItem('authToken', data.token);
            await AsyncStorage.setItem('userId', String(data.userId));
            await AsyncStorage.setItem('expiresIn', data.expiresIn.toString());

            Alert.alert('Login Successful!', 'Welcome!');

            router.replace('/');

        } catch (error) {
            setLoginAttempts(prev => prev + 1);
            Alert.alert("Error", "Login failed. Attempts left: " + (3 - loginAttempts - 1));

            if (loginAttempts + 1 >= 3) {
                setDialogVisible(true);
            }
        }
    };

    const changePassword = async () => {
        if (newPassword !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }
        try {
            const response = await fetch('http://192.168.0.14:8080/password/change-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({email, newPassword}),
            });

            if (!response.ok) {
                throw new Error('Password change failed');
            }

            Alert.alert('Success', 'Password changed successfully');
            setDialogVisible(false);
            setLoginAttempts(0);
        } catch (error) {
            Alert.alert("Error", "Password change failed");
        }
    };

    return (
        <View className="flex-1 bg-primary relative">
            <ImageBackground
                source={require('../../assets/images/loginBackground.jpg')}
                className="absolute inset-0 w-full h-full">
                <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                    <Text style={{fontSize: 24, marginBottom: 20}}>Login</Text>
                    <TextInput
                        className="w-[250px] h-[40px] border border-gray-500 mb-5 px-2.5 rounded-full"
                        placeholder="Email"
                        onChangeText={setEmail}
                        value={email}
                    />
                    <TextInput
                        className="w-[250px] h-[40px] border border-gray-500 mb-5 px-2.5 rounded-full"
                        placeholder="Password"
                        secureTextEntry
                        onChangeText={setPassword}
                        value={password}
                    />
                    <TouchableOpacity
                        onPress={handleLogin}
                        className="bg-blue-500 p-2.5 rounded mb-5">
                        <Text className="text-white">Login</Text>
                    </TouchableOpacity>
                    <Text>Do not have an account?</Text>
                    <TouchableOpacity
                        onPress={() => router.push('/auth/register')}>
                        <Text className="text-blue-500 mt-5">Create account here</Text>
                    </TouchableOpacity>
                    <Text className="mt-5">Forgot your password?</Text>
                    <TouchableOpacity onPress={() => setDialogVisible(true)}>
                        <Text className="text-blue-500 mt-2">Change your password here</Text>
                    </TouchableOpacity>
                </View>
            </ImageBackground>

            <Dialog.Container
                visible={dialogVisible}
                contentStyle={{ backgroundColor: '#00008b' }}>
                <Dialog.Title>Change Password</Dialog.Title>
                <Dialog.Input
                    label="New Password"
                    secureTextEntry
                    onChangeText={setNewPassword}
                    value={newPassword}
                />
                <Dialog.Input
                    label="Confirm Password"
                    secureTextEntry
                    onChangeText={setConfirmPassword}
                    value={confirmPassword}
                />
                <Dialog.Button label="Cancel" onPress={() => setDialogVisible(false)}/>
                <Dialog.Button label="Submit" onPress={changePassword}/>
            </Dialog.Container>
        </View>
    );
}

