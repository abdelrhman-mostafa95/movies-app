import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';
import { IMG_PATH } from '../utils/api';

const FavoriteListItem = ({ movie }) => {
  const { toggleFavorite } = useFavorites();

  const handleRemove = () => {
    toggleFavorite(movie.id);
  };
  const releaseDate = movie.release_date ? `Release Date: ${movie.release_date}` : 'N/A';
  const rating = movie.vote_average ? `Rates: ${movie.vote_average.toFixed(1)}` : 'N/A';

  return (
    <View style={styles.card}>
      {movie.poster_path && (
        <Image
          source={{ uri: `${IMG_PATH}${movie.poster_path}` }}
          style={styles.image}
        />
      )}

      <View style={styles.detailsContainer}>
        <Text style={styles.title} numberOfLines={2}>{movie.title || movie.name}</Text>
        <Text style={styles.metaText}>{releaseDate}</Text>
        <Text style={styles.metaText}>{rating}</Text>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={handleRemove}
        >
          <Ionicons name="trash-bin-outline" size={16} color="white" />
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#3E2C2A', 
    borderRadius: 16,
    marginVertical: 10,
    marginHorizontal: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
  },
  image: {
    width: 110,
    height: 160,
    resizeMode: 'cover',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  detailsContainer: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
    justifyContent: 'space-between',
  },
  title: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  metaText: {
    color: '#a3a3a3',
    fontSize: 14,
    marginBottom: 4,
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFD700',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginTop: 10,
    shadowColor: '#FFD700',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  removeButtonText: {
    color: '#000',
    fontWeight: '600',
    marginLeft: 6,
    fontSize: 14,
  },
});



export default FavoriteListItem;