import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies, favorites, onToggleFavorite, onRemoveFavorite }) => {
  if (!movies || movies.length === 0) {
    return (
      <div className="empty-state">
        <h3>No movies found</h3>
        <p>Try searching for a different movie title</p>
      </div>
    );
  }

  return (
    <div className="movies-grid">
      {movies.map((movie) => {
        // Check if this movie is in favorites by imdbID
        const isFavorite = favorites.some((fav) => fav.imdbID === movie.imdbID);

        return (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            isFavorite={isFavorite}
            onToggleFavorite={onToggleFavorite}
            onRemoveFavorite={onRemoveFavorite}
          />
        );
      })}
    </div>
  );
};

export default MovieList;
