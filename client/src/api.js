import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Configure axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Search movies
export const searchMovies = async (query) => {
  try {
    const response = await apiClient.get('/movies', {
      params: { search: query },
    });
    return response.data.data || [];
  } catch (error) {
    console.error('Error searching movies:', error);
    throw new Error(error.response?.data?.error || 'Failed to search movies');
  }
};

// Get favorite movies
export const getFavorites = async () => {
  try {
    const response = await apiClient.get('/favorites');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching favorites:', error);
    throw new Error('Failed to fetch favorites');
  }
};

// Add movie to favorites
export const addFavorite = async (movie) => {
  try {
    const response = await apiClient.post('/favorites', {
      title: movie.title,
      year: movie.year,
      imdbID: movie.imdbID,
      poster: movie.poster,
    });
    return response.data.data;
  } catch (error) {
    if (error.response?.status === 409) {
      throw new Error('Movie already in favorites');
    }
    console.error('Error adding favorite:', error);
    throw new Error(error.response?.data?.error || 'Failed to add favorite');
  }
};

// Remove favorite movie
export const removeFavorite = async (id) => {
  try {
    await apiClient.delete(`/favorites/${id}`);
  } catch (error) {
    console.error('Error removing favorite:', error);
    throw new Error('Failed to remove favorite');
  }
};

export default apiClient;
