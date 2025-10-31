import {Alert, Image, ScrollView, Text, TouchableOpacity, View} from "react-native";
import React, {useState,useEffect} from "react";
import {router, useLocalSearchParams} from "expo-router";
import useFetch from "@/services/useFetch";
import {fetchMovieDetails} from "@/services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface MovieInfoProps {
    label:string;
    value?: string|number|null;
}
interface MovieDetailsProps {
    onMovieChange: () => void;
}

const MovieInfo = ({label,value}:MovieInfoProps) =>(
    <View className = "flex-col items-start justify-center mt-5">
        <Text className="text-light-200 font-normal text-sm">
            {label}
        </Text>
        <Text className= "text-light-100 font-bold text-sm mt-2">
            {value || 'N/A'}
        </Text>
    </View>
)

interface UserMovie {
    movieId: number;
    userId: number;
}


const MovieDeatils = ()=> {

    const {id} = useLocalSearchParams();

    const {data: movie, loading} = useFetch(() => fetchMovieDetails(id as string));

    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        const checkIfSaved = async () => {
            try {
                const savedMovies = await AsyncStorage.getItem('savedMovies');
                const savedMoviesArray = savedMovies ? JSON.parse(savedMovies) : [];
                setIsSaved(savedMoviesArray.includes(id));
            } catch (error) {
                console.error("Failed to check if movie is saved: ", error);
            }
        };

        checkIfSaved();
    }, [id]);

    const handleToggleSaveMovie = async () => {
        try {
            const token = await AsyncStorage.getItem('authToken');

            if (!token) {
                Alert.alert('Please log in to save a movie');
                return;
            }

            const userId = await AsyncStorage.getItem('userId');

            if (!userId) {
                Alert.alert('This user does not exist');
                return;
            }

            let response;
            const savedMovies = (await AsyncStorage.getItem('savedMovies')) || '[]';
            const savedMoviesArray = JSON.parse(savedMovies);

            if (isSaved) {
                response = await fetch(`http://192.168.0.14:8080/movies/delete?userId=${userId}&movieId=${movie?.id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    }
                });

                if (response.ok) {
                    Alert.alert(isSaved ? 'Successfully removed the movie' : 'The film is saved');
                    if (isSaved) {
                        const newSavedMovies = savedMoviesArray.filter((movieId: string) => movieId !== id);
                        await AsyncStorage.setItem('savedMovies', JSON.stringify(newSavedMovies));
                    } else {
                        savedMoviesArray.push(id);
                        await AsyncStorage.setItem('savedMovies', JSON.stringify(savedMoviesArray));
                    }
                    setIsSaved(!isSaved);

                }
            } else {
                response = await fetch('http://192.168.0.14:8080/movies/save', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        userId: userId,
                        movieId: movie?.id,
                    }),
                });

                if (response.ok) {
                    Alert.alert('The film is saved');
                    savedMoviesArray.push(id);
                    await AsyncStorage.setItem('savedMovies', JSON.stringify(savedMoviesArray));
                    setIsSaved(true);

                } else {
                    Alert.alert('Failed to save the movie');
                }
            }
        } catch (error) {
            console.error(error);
            Alert.alert('Server error');
        }
    };
    return (
        <View className="bg-primary flex-1">
            <ScrollView contentContainerStyle={{paddingBottom: 80}}>
                <View>
                    <Image
                        source={{uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}`}}
                        className="w-full h-[550px]" resizeMode="stretch"
                    />
                </View>
                <View className="flex-col items-start justify-center mt-5 px-5">
                    <Text className="text-white font-bold text-xl">
                        {movie?.title}
                    </Text>
                    <TouchableOpacity
                        className={`rounded-lg py-1 px-4 mt-3 ${isSaved ? 'bg-green-500' : 'bg-blue-500'}`}
                        onPress={handleToggleSaveMovie}
                    >
                        <Text className="text-white font-semibold">{isSaved ? 'SAVED' : 'SAVE'}</Text>
                    </TouchableOpacity>
                    <View className="flex-row items-center gap-x-1 mt-2">
                        <Text className="text-light-200 text-sm">
                            {movie?.release_date?.split('-')[0]}
                        </Text>
                        <Text className="text-light-200 text-sm">
                            {movie?.runtime}m
                        </Text>
                    </View>
                    <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
                        <Image
                            source={require('../../assets/images/rate_12511911.png')}
                            className="size-4"
                        />
                        <Text className="text-white font-bold text-sm">
                            {Math.round(movie?.vote_average ?? 0)}/10
                        </Text>
                        <Text className="text-light-200 text-sm">
                            ({movie?.vote_count} votes)
                        </Text>
                    </View>
                    <MovieInfo label="Overview" value={movie?.overview}/>
                    <MovieInfo label="Genres" value={movie?.genres?.map((g) => g.name).join(' - ') || 'N/A'}/>
                    <View className="flex flex-row justify-between w-1/2">
                        <MovieInfo label="Budget"
                                   value={movie?.budget !== undefined ? `$${(movie.budget / 1_000_000).toFixed(2)} million  ` : "N/A"}/>
                        <MovieInfo label="Revenue"
                                   value={movie?.revenue !== undefined ? `$${(Math.round(movie.revenue) / 1_000_000).toLocaleString()} million` : "N/A"}/>
                    </View>
                    <MovieInfo label="Production Companies"
                               value={movie?.production_companies.map((c) => c.name).join(' - ') || 'N/A'}/>
                </View>
            </ScrollView>
            <TouchableOpacity
                className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50 border border-yellow-400"
                onPress={router.back}
            >
                <Image
                    source={require('../../assets/images/arrow.png')}
                    className="size-5 mr-1 mt-0.5 rotate-180"
                    tintColor="#fff"
                />
                <Text className="text-white font-semibold text-base">Go back</Text>
            </TouchableOpacity>
        </View>
    );
}
export default MovieDeatils;