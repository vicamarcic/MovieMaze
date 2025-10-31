import React, {useCallback, useEffect, useState} from 'react';
import { View, FlatList, Text, ActivityIndicator, ImageBackground, ScrollView, Image } from 'react-native';
import {useFocusEffect, useRouter} from 'expo-router';
import AsyncStorage from "@react-native-async-storage/async-storage";
import MovieCard from "@/components/MovieCard";
import { fetchSavedMovies } from "@/services/api";
import MovieDeatils from "@/app/movies/[id]";

interface Movie {
    id: number;
    title: string;
    adult: boolean;
    backdrop_path: string;
    genre_ids: number[];
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
}

const Saved = () => {
    const router = useRouter();
    const [savedMovies, setSavedMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);

    const updateMoviesList = useCallback(async () => {
        setLoading(true);
        try {
            const movies = await fetchSavedMovies();
            setSavedMovies(movies);
        } catch (error) {
            setError(error as Error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const checkAuthentication = async () => {
            const token = await AsyncStorage.getItem('authToken');
            if (!token) {
                router.push('/auth/login');
                return;
            }
            await updateMoviesList();
        };

        checkAuthentication();
    }, [router, updateMoviesList]);

    useFocusEffect(
        useCallback(() => {
            const onFocusLoad = async () => {
                await updateMoviesList();
            };

            onFocusLoad();
        }, [updateMoviesList])
    );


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
                        {loading ? (
                            <>
                                <ActivityIndicator size="large" color="white" className="mt-10" />
                                <Text className="text-white mt-2">Loading saved movies...</Text>
                            </>
                        ) : error ? (
                            <Text className="text-red-500">Error: {error.message}</Text>
                        ) : (
                            <View className="w-full">
                                <Text className="text-lg text-white font-bold mt-5 mb-3">Saved Movies</Text>
                                {savedMovies.length > 0 ? (
                                    <FlatList
                                        data={savedMovies}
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
                                ) : (
                                    <Text className="text-white mt-2">No saved movies yet.</Text>
                                )}
                            </View>
                        )}
                    </View>
                </ScrollView>
            </ImageBackground>
        </View>
    );
};


export default Saved;