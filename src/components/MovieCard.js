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
              color={isFav ? "red" : "white"} 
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
    backgroundColor: '#1E1E1E',
    borderRadius: 10,
    marginVertical: 10,
    width: '100%', 
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 8,
  },
  image: {
    width: '100%', 
    height: width * 1.5 * 0.7, 
    resizeMode: 'cover',
  },
  placeholder: {
    width: '100%',
    height: 300,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: 'gray',
    marginTop: 5,
    fontSize: 12,
  },
  detailsContainer: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    flexShrink: 1, 
    paddingRight: 10,
  },
  favoriteIcon: {
    padding: 5,
  },
});

export default MovieCard;
