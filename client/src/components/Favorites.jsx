import React from 'react';
import MovieCard from './MovieCard';

const Favorites = ({ favorites, onRemoveFavorite }) => {
  if (favorites.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Favorites Yet</h3>
        <p>Add some movies to your favorites to see them here!</p>
      </div>
    );
  }

  return (
    <div className="movies-grid">
      {favorites.map((movie) => (
        <MovieCard
          key={movie._id}
          movie={movie}
          isFavorite={true}
          onRemoveFavorite={onRemoveFavorite}
          onRemove={onRemoveFavorite}
        />
      ))}
    </div>
  );
};

export default Favorites;
