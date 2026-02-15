import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import Favorites from './components/Favorites';
import {
  searchMovies,
  getFavorites,
  addFavorite,
  removeFavorite,
} from './api';

const App = () => {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('search');
  const [hasSearched, setHasSearched] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Toggle theme
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark');
  };

  // Fetch favorites when component mounts
  useEffect(() => {
    loadFavorites();
  }, []);

  // Clear messages after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const loadFavorites = async () => {
    try {
      const data = await getFavorites();
      setFavorites(data);
    } catch (err) {
      console.error('Error loading favorites:', err.message);
    }
  };

  const handleSearch = async (query) => {
    setIsLoading(true);
    setError('');
    setSuccess('');
    setHasSearched(true);

    try {
      const data = await searchMovies(query);
      if (data.length === 0) {
        setError('No movies found. Try a different search term.');
        setMovies([]);
      } else {
        setMovies(data);
      }
    } catch (err) {
      setError(err.message);
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddFavorite = async (movie) => {
    try {
      const newFavorite = await addFavorite(movie);
      setFavorites([...favorites, newFavorite]);
      setSuccess(`✓ "${movie.title}" added to favorites!`);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRemoveFavorite = async (id) => {
    try {
      // Find the movie to get its title
      const movie = favorites.find((m) => m._id === id);
      const movieTitle = movie?.title || 'Movie';

      await removeFavorite(id);
      setFavorites(favorites.filter((m) => m._id !== id));
      setSuccess(`✓ "${movieTitle}" removed from favorites!`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      {/* Animated Background Orbs */}
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="orb orb-4"></div>
        <div className="orb orb-5"></div>
      </div>

      {/* Header */}
      <header>
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <h1>Movie Picker</h1>
        <p>Discover, search, and save your favorite movies</p>
      </header>

      {/* Main Container */}
      <div className="container">
        {/* Messages */}
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            <span>🔍 Search Movies</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            <span>❤️ Favorites ({favorites.length})</span>
          </button>
        </div>

        {/* Search Tab */}
        {activeTab === 'search' && (
          <>
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />

            {/* Loading Spinner */}
            {isLoading && (
              <div className="loading-container">
                <div className="spinner"></div>
                <p>Searching for movies...</p>
              </div>
            )}

            {/* Movies Grid */}
            {!isLoading && hasSearched && (
              <div>
                <div className="section-header">
                  <h2>
                    {movies.length > 0
                      ? `Found ${movies.length} movie${movies.length !== 1 ? 's' : ''}`
                      : 'No Results'}
                  </h2>
                </div>
                <MovieList
                  movies={movies}
                  favorites={favorites}
                  onToggleFavorite={handleAddFavorite}
                  onRemoveFavorite={handleRemoveFavorite}
                />
              </div>
            )}

            {/* Initial State */}
            {!isLoading && !hasSearched && (
              <div className="empty-state">
                <h3>Start Your Movie Journey</h3>
                <p>Search for any movie and build your personalized collection</p>
              </div>
            )}
          </>
        )}

        {/* Favorites Tab */}
        {activeTab === 'favorites' && (
          <>
            <div className="section-header">
              <h2>My Favorite Movies</h2>
            </div>
            <Favorites
              favorites={favorites}
              onRemoveFavorite={handleRemoveFavorite}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default App;
