import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  ActivityIndicator, 
  TextInput, 
  TouchableOpacity,
  ScrollView,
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
  { name: 'Upcoming Movies', key: 'upcoming', apiFunc: getUpcomingMovies },
  { name: 'Now Playing Movies', key: 'nowPlaying', apiFunc: getNowPlayingMovies },
];

const HomeScreen = ({ navigation }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState(MOVIE_TYPES[0].key);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false); 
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
    setShowFilterDropdown(false); 
  };

  const renderItem = ({ item }) => (
    <MovieCard movie={item} /> 
  );
  
  const FilterDropdown = () => {
    if (!showFilterDropdown || searchTerm.trim() !== '') return null; 

    return (
      <View style={styles.dropdownContainer}>
        {MOVIE_TYPES.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={[
              styles.dropdownItem,
              activeFilter === item.key && styles.activeDropdownItem
            ]}
            onPress={() => handleFilterChange(item.key)}
          >
            <Text style={[
              styles.dropdownItemText,
              activeFilter === item.key && styles.activeDropdownItemText
            ]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };
  if (loading && movies.length === 0) { 
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF0000" />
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
    const currentFilterName = MOVIE_TYPES.find(item => item.key === activeFilter)?.name || 'Movies';


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
            <TextInput
            style={styles.searchInput}
            placeholder={searchTerm ? 'Searching...' : `Search ${currentFilterName}...`}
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
        <TouchableOpacity 
            style={[styles.filterButton, searchTerm.trim() !== '' && styles.disabledFilterButton]}
            onPress={() => setShowFilterDropdown(prev => !prev)}
            disabled={searchTerm.trim() !== ''}
        >
            <Text style={styles.filterButtonText}>Filter <Ionicons name={showFilterDropdown ? "chevron-up" : "chevron-down"} size={14} color="white" /></Text>
        </TouchableOpacity>
      </View>

      <FilterDropdown />
      <FlatList
        data={movies}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={[
          styles.list,
          movies.length === 0 && styles.listEmpty
        ]}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    flex: 1, 
    paddingHorizontal: 10,
    height: 40,
    marginRight: 10, 
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
  },
  clearButton: {
    padding: 5,
  },
  filterButton: {
    backgroundColor: '#FF0000',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
  },
  filterButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  disabledFilterButton: {
    opacity: 0.5,
  },
  dropdownContainer: {
    position: 'absolute',
    top: 60,
    right: 15,
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    zIndex: 10,
    minWidth: 150,
    borderWidth: 1,
    borderColor: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 8,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  dropdownItemText: {
    color: '#fff',
    fontSize: 15,
  },
  activeDropdownItem: {
    backgroundColor: '#333333', 
  },
  activeDropdownItemText: {
    color: '#FF0000',
    fontWeight: 'bold',
  },
 
  list: {
    paddingVertical: 10,
    paddingHorizontal: 15, 
  },
  listEmpty: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
  },
  emptyText: {
    color: 'gray',
    fontSize: 16,
    marginTop: 10,
  }
});

export default HomeScreen;
