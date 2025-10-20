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
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 15,
    overflow: 'hidden',
  },
  image: {
    width: 100,
    height: 150,
    resizeMode: 'cover',
  },
  detailsContainer: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  metaText: {
    color: 'gray',
    fontSize: 14,
    marginBottom: 2,
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'red',
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 10,
    alignSelf: 'flex-start', 
  },
  removeButtonText: {
    color: 'white',
    marginLeft: 5,
    fontWeight: 'bold',
  }
});

export default FavoriteListItem;