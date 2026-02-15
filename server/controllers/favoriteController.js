const Movie = require('../models/Movie');

// Get all favorite movies
const getFavorites = async (req, res) => {
  try {
    const favorites = await Movie.find();
    res.json({
      success: true,
      data: favorites,
    });
  } catch (error) {
    console.error('Error fetching favorites:', error.message);
    res.status(500).json({
      error: 'Failed to fetch favorites',
    });
  }
};

// Add movie to favorites
const addFavorite = async (req, res) => {
  try {
    const { title, year, imdbID, poster } = req.body;

    // Validate required fields
    if (!title || !imdbID) {
      return res.status(400).json({
        error: 'Title and IMDb ID are required',
      });
    }

    // Check if movie already exists
    const existingMovie = await Movie.findOne({ imdbID });
    if (existingMovie) {
      return res.status(409).json({
        error: 'Movie already in favorites',
      });
    }

    // Create and save new movie
    const movie = Movie({
      title,
      year: year || 'N/A',
      imdbID,
      poster: poster || 'https://via.placeholder.com/300x450?text=No+Poster',
    });

    await movie.save();

    res.status(201).json({
      success: true,
      message: 'Movie added to favorites',
      data: movie,
    });
  } catch (error) {
    console.error('Error adding favorite:', error.message);
    res.status(500).json({
      error: 'Failed to add favorite movie',
    });
  }
};

// Remove movie from favorites
const removeFavorite = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID format
    if (!id) {
      return res.status(400).json({
        error: 'Movie ID is required',
      });
    }

    const deletedMovie = await Movie.findByIdAndDelete(id);

    if (!deletedMovie) {
      return res.status(404).json({
        error: 'Movie not found',
      });
    }

    res.json({
      success: true,
      message: 'Movie removed from favorites',
    });
  } catch (error) {
    console.error('Error removing favorite:', error.message);
    res.status(500).json({
      error: 'Failed to remove favorite movie',
    });
  }
};

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite,
};
