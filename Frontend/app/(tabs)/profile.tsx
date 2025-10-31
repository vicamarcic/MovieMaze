import {View, Text, TouchableOpacity, Alert, Image,ImageBackground} from "react-native";
import React, {useCallback, useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useRouter} from "expo-router";

const Profile = () => {
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [savedMoviesCount, setSavedMoviesCount] = useState(0);
    const router = useRouter();

    const loadUserData = useCallback(async () => {
        try {
            const token = await AsyncStorage.getItem('authToken');
            const userId = await AsyncStorage.getItem('userId');

            if (!token || !userId) {
                router.replace('/auth/login');
                return;
            }

            const response = await fetch('http://192.168.0.14:8080/user/profile', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch user data.');
            }

            const userData = await response.json();
            setUserName(userData.name);
            setUserEmail(userData.email);

            const moviesResponse = await fetch(`http://192.168.0.14:8080/movies/savedMovies/count?userId=${userId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!moviesResponse.ok) {
                throw new Error('Failed to fetch saved movies count.');
            }

            const moviesCount = await moviesResponse.json();
            setSavedMoviesCount(moviesCount);

        } catch (error) {
            Alert.alert("Error", "Error fetching user data.");
        }
    }, []);

    useEffect(() => {
        const intervalId = setInterval(() => {
            loadUserData();
        }, 1000);

        return () => clearInterval(intervalId);
    }, [loadUserData]);

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem('authToken');
            await AsyncStorage.removeItem('expiresIn');
            router.replace('/auth/login');
        } catch (error) {
            Alert.alert('Error', 'Failed to log out');
        }
    };

    return (
        <View className="flex bg-primary">
            <ImageBackground
                source={require('../../assets/const/3289.jpg')}
                className="inset-0 w-full h-full"
            >
                <View className="items-center mt-10">
                    <Image
                        source={require('../../assets/images/loading_17878638.png')}
                        className="w-12 h-12 mt-2"
                    />
                </View>
                <View className="justify-start mt-4 mx-5">
                    <Text className="text-lg text-white">Name: {userName}</Text>
                    <Text className="text-lg text-white">Email: {userEmail}</Text>
                    <Text className="text-lg text-white">Saved Movies: {savedMoviesCount}</Text>
                </View>
                <TouchableOpacity
                    className="left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 mt-5 mb-5
                              flex flex-row items-center justify-center z-30 border border-yellow-400"
                    onPress={handleLogout}

                >
                    <Text className="text-lg text-dark-300 font-bold">Logout</Text>
                </TouchableOpacity>
            </ImageBackground>
        </View>
    );
}

export default Profile;
