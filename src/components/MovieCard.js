import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useFavorites } from '../context/FavoritesContext';
import { IMG_PATH } from '../utils/api';

const { width } = Dimensions.get('window');

const MovieCard = ({ movie }) => {
  const navigation = useNavigation();
  const { isFavorite, toggleFavorite } = useFavorites();
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  const isFav = isFavorite(movie.id);

  const handlePress = () => {
    navigation.navigate('Details', {
      movieId: movie.id,
      movieTitle: movie.title || movie.name
    });
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
    >
      {movie.poster_path ? (
        <Image
          source={{ uri: `${IMG_PATH}${movie.poster_path}` }}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <Ionicons name="film-outline" size={50} color="gray" />
          <Text style={styles.placeholderText}>No Image</Text>
        </View>
      )}
      <View style={styles.detailsContainer}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>{movie.title || movie.name}</Text>
          <TouchableOpacity
            onPress={() => toggleFavorite(movie.id)}
            style={styles.favoriteIcon}
          >
            <Ionicons
              name={isFav ? "heart" : "heart-outline"}
              size={24}
              color={isFav ? "#FFD700" : "white"}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'column',
    backgroundColor: '#3E2C2A', 
    borderRadius: 16,
    marginVertical: 8,
    marginHorizontal: 8,
    width: (width / 2) - 24, 
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 6,
  },
  image: {
    width: '100%',
    height: width * 0.68,
    resizeMode: 'cover',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  placeholder: {
    width: '100%',
    height: 180,
    backgroundColor: '#2C1F1D',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  placeholderText: {
    color: '#a3a3a3',
    marginTop: 6,
    fontSize: 13,
  },
  detailsContainer: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#382922',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    flexShrink: 1,
    paddingRight: 10,
    letterSpacing: 0.3,
  },
  favoriteIcon: {
    padding: 6,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
});



export default MovieCard;
