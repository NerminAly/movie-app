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
            color={isFav ? "red" : "white"} 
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
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
  poster: {
    width: '100%',
    height: 450,
    resizeMode: 'cover',
  },
  detailsBox: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    flexShrink: 1, 
  },
  favoriteIcon: {
    marginLeft: 15,
    marginTop: 5,
  },
  metaRow: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'space-between',
    width: '50%',
  },
  metaText: {
    color: 'gray',
    fontSize: 16,
    fontWeight: '600',
  },
  genresTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  genresText: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 20,
  },
  overviewTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  overviewText: {
    color: '#ccc',
    fontSize: 16,
    lineHeight: 24,
  },
});

export default DetailsScreen;