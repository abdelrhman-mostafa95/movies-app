import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ActivityIndicator } from 'react-native';
import { getMovieById, IMG_PATH } from '../utils/api';
import { useFavorites } from '../context/FavoritesContext';
import { Ionicons } from '@expo/vector-icons';

const DetailsScreen = ({ route, navigation }) => {
  const { movieId, movieTitle } = route.params;

  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    if (movieTitle) {
      navigation.setOptions({ title: movieTitle });
    }
  }, [movieTitle, navigation]);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      const details = await getMovieById(movieId);
      setMovieDetails(details);
      setLoading(false);
    };

    fetchDetails();
  }, [movieId]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF0000" />
      </View>
    );
  }

  if (!movieDetails) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Failed to load movie details.</Text>
      </View>
    );
  }

  const releaseYear = movieDetails.release_date ? new Date(movieDetails.release_date).getFullYear() : 'N/A';
  const rating = movieDetails.vote_average ? movieDetails.vote_average.toFixed(1) : 'N/A';
  const genres = movieDetails.genres ? movieDetails.genres.map(g => g.name).join(', ') : 'N/A';
  const isFav = isFavorite(movieDetails.id);

  return (
    <ScrollView style={styles.container}>
      {movieDetails.poster_path && (
        <Image
          source={{ uri: `${IMG_PATH}${movieDetails.poster_path}` }}
          style={styles.poster}
        />
      )}

      <View style={styles.detailsBox}>
        <View style={styles.header}>
          <Text style={styles.title}>{movieDetails.title}</Text>

          <Ionicons
            name={isFav ? "heart" : "heart-outline"}
            size={32}
            color={isFav ? "#FFD700" : "white"}
            onPress={() => toggleFavorite(movieDetails.id)}
            style={styles.favoriteIcon}
          />
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>
            <Ionicons name="calendar-outline" size={16} color="gray" /> {releaseYear}
          </Text>
          <Text style={styles.metaText}>
            <Ionicons name="star" size={16} color="gold" /> {rating}
          </Text>
        </View>

        <Text style={styles.genresTitle}>Genres:</Text>
        <Text style={styles.genresText}>{genres}</Text>

        <Text style={styles.overviewTitle}>Overview:</Text>
        <Text style={styles.overviewText}>{movieDetails.overview || "No description available."}</Text>

      </View>
    </ScrollView>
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
  errorText: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: '600',
  },
  poster: {
    width: '100%',
    height: 480,
    resizeMode: 'cover',
  },
  detailsBox: {
    padding: 20,
    backgroundColor: '#3E2C2A',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: -4 },
    shadowRadius: 10,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  title: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '800',
    flexShrink: 1,
    letterSpacing: 0.5,
  },
  favoriteIcon: {
    padding: 8,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 20,
  },
  metaText: {
    color: '#b3b3b3',
    fontSize: 15,
    fontWeight: '500',
    flexDirection: 'row',
    alignItems: 'center',
  },
  genresTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 6,
  },
  genresText: {
    color: '#a3a3a3',
    fontSize: 15,
    marginBottom: 20,
    lineHeight: 22,
  },
  overviewTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  overviewText: {
    color: '#cccccc',
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.2,
  },
});



export default DetailsScreen;