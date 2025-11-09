import axios from 'axios';
export const API_KEY = "9813ce01a72ca1bd2ae25f091898b1c7";
export const BASE_URL = "https://api.themoviedb.org/3";
export const IMG_PATH = "https://image.tmdb.org/t/p/w500/";
const fetchMovies = async (url) => {
    try {
        const response = await axios.get(url);
        return response.data.results || [];
    } catch (error) {
        console.error("Error fetching movies from API:", error);
        return [];
    }
};
export const getPopularMovies = (page = 1) => 
    fetchMovies(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`);

export const getTopRatedMovies = (page = 1) => 
    fetchMovies(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`);
    
export const getUpcomingMovies = (page = 1) => 
    fetchMovies(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`);
    
export const getNowPlayingMovies = (page = 1) => 
    fetchMovies(`${BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=en-US&page=${page}`);

export const searchMovies = (query, page = 1) => {
    if (!query) return Promise.resolve([]);
    const searchUrl = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=${page}`;
    return fetchMovies(searchUrl);
};

export const getMovieById = async (id) => {
    const url = `${BASE_URL}/movie/${id}?api_key=${API_KEY}`;
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error(`Error fetching details for movie ID ${id}:`, error);
        return null;
    }
};