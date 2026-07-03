import React from 'react';
import MovieCard from './MovieCard';

function MovieSearch({ movies, favorites, onToggleFavorite }) {
  if (!movies || movies.length === 0) {
    return <p style={{ textAlign: 'center', padding: '20px' }}>No hay resultados disponibles.</p>;
  }

  const gridEstilo = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '16px',
    width: '100%',
    padding: '10px 0'
  };

  return (
    <div style={gridEstilo}>
      {movies.map((movie) => (
        <MovieCard 
          key={movie.imdbID} 
          movie={movie} 
          isFavorite={favorites.includes(movie.imdbID)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default MovieSearch;