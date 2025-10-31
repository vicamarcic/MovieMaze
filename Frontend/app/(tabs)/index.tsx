import {ImageBackground, ScrollView, View, Image, ActivityIndicator, Text, FlatList} from "react-native";
import React, {useEffect} from 'react';
import SearchBar from "@/components/SearchBar";
import {useRouter} from "expo-router";
import useFetch from "@/services/useFetch";
import {fetchMovies} from "@/services/api";
import MovieCard from "@/components/MovieCard";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function Index() {

    const router = useRouter();

    const {data:movies,loading:moviesLoading,error:moviesError} = useFetch(()=>fetchMovies({
        query: ''
    }));

    useEffect(() => {
        const checkAuthentication = async () => {
            const token = await AsyncStorage.getItem('authToken');
            if (!token) {
                router.push('/auth/login');
            }
        };

        checkAuthentication();
    }, []);

    return (
        <View className="flex-1 bg-primary relative">
            <ImageBackground
                source={require('../../assets/const/3289.jpg')}
                className="absolute inset-0 w-full h-full"
            >
                <ScrollView
                    className="flex-1 px-4"
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ minHeight: '100%', paddingTop: 40, paddingBottom: 20 }}
                >
                    <View className="pt-10 items-center">
                        <Image
                            source={require('../../assets/images/loading_17878638.png')}
                            className="w-12 h-12 mb-2"
                        />
                        {moviesLoading ? (
                            <ActivityIndicator
                                size="large"
                                color="white"
                                className="mt-10"
                            />
                        ) : moviesError ? (
                            <Text className="text-red-500">Error: {moviesError?.message}</Text>
                        ) : (
                            <View className="w-full">
                                <SearchBar
                                    onPress={() => router.push("/search")}
                                    placeholder="Search for a movie" value={""}
                                    onChangeText={function (text: string): void {
                                        throw new Error("Function not implemented.");
                                    }}                                />
                                <Text className="text-lg text-white font-bold mt-5 mb-3">Latest movies</Text>
                                <FlatList
                                    data={movies}
                                    renderItem={({ item }) => (
                                        <MovieCard
                                            {...item}
                                        />
                                    )}
                                    keyExtractor={(item) => item.id.toString()}
                                    numColumns={3}
                                    columnWrapperStyle={{ justifyContent: 'flex-start', gap: 10, marginBottom: 10 }}
                                    contentContainerStyle={{ paddingBottom: 40 }}
                                    scrollEnabled={false}
                                />
                            </View>
                        )}
                    </View>
                </ScrollView>
            </ImageBackground>
        </View>
    );
}
