import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';
import { getMovieById } from '../utils/api';
import FavoriteListItem from '../components/FavoriteListItem';

const FavouritesScreen = () => {
  const { favoriteMovieIds } = useFavorites();
  const [favoriteMovies, setFavoriteMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavoriteDetails = useCallback(async () => {
    if (favoriteMovieIds.length === 0) {
      setFavoriteMovies([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const detailPromises = favoriteMovieIds.map(id => getMovieById(id));
      const results = await Promise.all(detailPromises);

      const validMovies = results.filter(movie => movie !== null);

      setFavoriteMovies(validMovies);
    } catch (error) {
      console.error("Error fetching favorite movie details:", error);
    } finally {
      setLoading(false);
    }
  }, [favoriteMovieIds]);

  useFocusEffect(
    useCallback(() => {
      fetchFavoriteDetails();
    }, [fetchFavoriteDetails])
  );

  const renderItem = ({ item }) => (
    <FavoriteListItem movie={item} />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="film-outline" size={60} color="#FFD700" />
      <Text style={styles.emptyText}>Your Favorite List is Empty</Text>
      <Text style={styles.emptySubText}>Pick up your Favorite Movies</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF0000" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteMovies}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={favoriteMovies.length === 0 ? styles.centerContent : styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  centerContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D0D0D',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#3E2C2A',
    borderRadius: 20,
    marginHorizontal: 30,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
  emptyText: {
    color: '#FFD700',
    fontSize: 22,
    fontWeight: '700',
    marginTop: 12,
    letterSpacing: 0.5,
  },
  emptySubText: {
    color: '#a3a3a3',
    fontSize: 16,
    marginTop: 6,
    letterSpacing: 0.3,
  },
});



export default FavouritesScreen;