import React from 'react';

const MovieModal = ({ movie, isOpen, onClose }) => {
  if (!isOpen || !movie) return null;

  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster';

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`} onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{movie.title || movie.Title}</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <img
            src={posterUrl}
            alt={movie.title || movie.Title}
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', marginBottom: '20px' }}
          />

          <div style={{ lineHeight: '1.8' }}>
            <p>
              <strong>Year:</strong> {movie.year || movie.Year}
            </p>
            <p>
              <strong>IMDb ID:</strong> {movie.imdbID || 'N/A'}
            </p>
            <p>
              <strong>Type:</strong> {movie.Type || 'Movie'}
            </p>
            {movie.Plot && (
              <p>
                <strong>Plot:</strong> {movie.Plot}
              </p>
            )}
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            <button className="btn" onClick={onClose}>
              Close
            </button>
            <a
              href={`https://www.imdb.com/title/${movie.imdbID || ''}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ flex: 1, textAlign: 'center', textDecoration: 'none' }}
            >
              View on IMDb
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
