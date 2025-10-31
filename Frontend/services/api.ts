
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Movie {
    id: number;
    title: string;
    original_title: string;
    overview: string;
    poster_path: string
    backdrop_path: string;
    release_date: string;
    genre_ids: number[];
    popularity: number;
    vote_average: number;
    vote_count: number;
    original_language: string;
    adult: boolean;
    video: boolean;
}
interface MovieDetails {
    adult: boolean;
    backdrop_path: string | null;
    belongs_to_collection: {
        id: number;
        name: string;
        poster_path: string;
        backdrop_path: string;
    } | null;
    budget: number;
    genres: {
        id: number;
        name: string;
    }[];
    homepage: string | null;
    id: number;
    imdb_id: string | null;
    original_language: string;
    original_title: string;
    overview: string | null;
    popularity: number;
    poster_path: string | null;
    production_companies: {
        id: number;
        logo_path: string | null;
        name: string;
        origin_country: string;
    }[];
    production_countries: {
        iso_3166_1: string;
        name: string;
    }[];
    release_date: string;
    revenue: number;
    runtime: number | null;
    spoken_languages: {
        english_name: string;
        iso_639_1: string;
        name: string;
    }[];
    status: string;
    tagline: string | null;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
}

export const TMDB_CONFIG={
    BASE_URL: "https://api.themoviedb.org/3",
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
    }
}

export const fetchMovies = async ({ query }: {query: string}) => {
    const endpoint = query
        ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const response = await fetch(endpoint, {
        method: "GET",
        headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) {
        throw new Error("Failed to fetch movies");
    }

    const data = await response.json();

    return data.results;
};

export const fetchMovieDetails = async (movieId: string):Promise<MovieDetails> => {
    try {
        const response = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`, {
            method: 'GET',
            headers: TMDB_CONFIG.headers,
        });

        if (!response.ok) {
            throw new Error("Failed to fetch movie details");
        }
        const data = await response.json();

        return data;

    }catch (error) {
        console.log(error);
        throw error;
    }
}

export const fetchSavedMovies = async (): Promise<Movie[]> => {
    try {
        const userId = await AsyncStorage.getItem("userId");
        if (!userId) {
            throw new Error("User ID not found");
        }

        const token = await AsyncStorage.getItem("authToken");

        const response = await fetch(`http://192.168.0.14:8080/movies/savedMovies?userId=${userId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch saved movies");
        }

        const userMovies: { movieId: number }[] = await response.json();

        const moviesData: Movie[] = await Promise.all(
            userMovies.map(async (um) => {
                const movieResponse = await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${um.movieId}?api_key=${TMDB_CONFIG.API_KEY}`, {
                    method: 'GET',
                    headers: TMDB_CONFIG.headers,
                });
                if (!movieResponse.ok) {
                    throw new Error(`Failed to fetch movie details for movie ID: ${um.movieId}`);
                }
                return movieResponse.json();
            })
        );

        return moviesData;
    } catch (error) {
        console.error("Error fetching saved movies:", error);
        throw error;
    }
};