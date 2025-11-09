import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MovieCard from '../components/MovieCard';
import {
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getNowPlayingMovies,
  searchMovies
} from '../utils/api';

const MOVIE_TYPES = [
  { name: 'Popular', key: 'popular', apiFunc: getPopularMovies },
  { name: 'Top Movies', key: 'topRated', apiFunc: getTopRatedMovies },
  { name: 'Upcoming', key: 'upcoming', apiFunc: getUpcomingMovies },
  { name: 'Now Playing', key: 'nowPlaying', apiFunc: getNowPlayingMovies },
];

const HomeScreen = ({ navigation }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState(MOVIE_TYPES[0].key);

  const fetchMoviesData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let data = [];

      if (searchTerm.trim() !== '') {
        data = await searchMovies(searchTerm);
      } else {
        const filter = MOVIE_TYPES.find(item => item.key === activeFilter);
        data = await filter.apiFunc(1);
      }

      setMovies(data);
    } catch (err) {
      setError('Failed to fetch movies or search results.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [activeFilter, searchTerm]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchMoviesData();
    }, searchTerm.trim() !== '' ? 500 : 0);

    return () => {
      clearTimeout(handler);
    };
  }, [fetchMoviesData, searchTerm]);

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    setSearchTerm('');
  };

  const renderItem = ({ item }) => (
    <MovieCard movie={item} />
  );

  if (loading && movies.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FFD700" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="alert-circle-outline" size={50} color="gray" />
      <Text style={styles.emptyText}>No movies found for "{searchTerm}"</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder={searchTerm ? 'Searching...' : `Search ${MOVIE_TYPES.find(f => f.key === activeFilter)?.name}...`}
            placeholderTextColor="#888"
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
          {searchTerm.length > 0 && (
            <TouchableOpacity onPress={() => setSearchTerm('')} style={styles.clearButton}>
              <Ionicons name="close-circle" size={20} color="#888" />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <View style={styles.filtersRow}>
        {MOVIE_TYPES.map(item => (
          <TouchableOpacity
            key={item.key}
            style={[
              styles.filterButton,
              activeFilter === item.key && styles.activeFilterButton
            ]}
            onPress={() => handleFilterChange(item.key)}
          >
            <Text
              style={[
                styles.filterButtonText,
                activeFilter === item.key && styles.activeFilterButtonText
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={movies}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={[
          styles.list,
          movies.length === 0 && styles.listEmpty
        ]}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  filtersRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  filterButton: {
    backgroundColor: '#3E2723',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  activeFilterButton: {
    backgroundColor: '#FFD700',
  },
  filterButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  activeFilterButtonText: {
    color: '#3E2723',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0D0D0D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#ccc',
    fontSize: 16,
    marginTop: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    flex: 1,
    paddingHorizontal: 12,
    height: 44,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
  },
  clearButton: {
    padding: 5,
  },
  list: {
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  listEmpty: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
    backgroundColor: '#121212',
    marginHorizontal: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },
  emptyText: {
    color: '#a3a3a3',
    fontSize: 16,
    marginTop: 10,
    letterSpacing: 0.2,
  },
});

export default HomeScreen;
