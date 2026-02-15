import React from 'react';

const MovieCard = ({ movie, isFavorite, onToggleFavorite, onRemove }) => {
  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster';
  const imdbID = movie.imdbID || movie._id;

  return (
    <div className="movie-card">
      <img src={posterUrl} alt={movie.Title} className="movie-poster" />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title || movie.Title}</h3>
        <p className="movie-year">{movie.year || movie.Year}</p>
        <div className="movie-actions">
          {!isFavorite ? (
            <button
              className="btn btn-favorite"
              onClick={() =>
                onToggleFavorite({
                  title: movie.title || movie.Title,
                  year: movie.year || movie.Year,
                  imdbID: imdbID,
                  poster: posterUrl,
                })
              }
            >
              Add to Favorites
            </button>
          ) : (
            <button
              className="btn btn-remove"
              onClick={() => onRemove(imdbID)}
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
