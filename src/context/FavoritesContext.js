import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage'; 

const FavoritesContext = createContext();
const STORAGE_KEY = '@FavoriteMovies';

export const FavoritesProvider = ({ children }) => {
    const [favoriteMovieIds, setFavoriteMovieIds] = useState([]);
    useEffect(() => {
        const loadFavorites = async () => {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            const ids = jsonValue != null ? JSON.parse(jsonValue) : [];
            setFavoriteMovieIds(ids);
        };
        loadFavorites();
    }, []);
    
    useEffect(() => {
        const saveFavorites = async () => {
            const jsonValue = JSON.stringify(favoriteMovieIds);
            await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
        };
        saveFavorites();
    }, [favoriteMovieIds]);
    
    const isFavorite = (movieId) => favoriteMovieIds.includes(movieId);

    const toggleFavorite = (movieId) => {
        setFavoriteMovieIds(prevIds => {
            if (isFavorite(movieId)) {
                return prevIds.filter(id => id !== movieId); 
            } else {
                return [...prevIds, movieId]; 
            }
        });
    };
    return (
        <FavoritesContext.Provider 
            value={{ 
                favoriteMovieIds, 
                isFavorite, 
                toggleFavorite,
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
};
export const useFavorites = () => useContext(FavoritesContext);