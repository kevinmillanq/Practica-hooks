import React from 'react';

function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  const cardEstilo = {
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '20px 16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)',
    transition: 'transform 0.15s ease'
  };

  const titleEstilo = {
    fontSize: '15px',
    fontWeight: 'bold',
    color: '#002b5c',
    margin: '0 0 6px 0',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    width: '100%'
  };

  const metaEstilo = {
    fontSize: '13px',
    color: '#718096',
    margin: '0 0 16px 0'
  };

  const buttonEstilo = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '28px',
    padding: '0',
    lineHeight: '1',
    outline: 'none',
    transition: 'transform 0.1s ease'
  };

  return (
    <div 
      style={cardEstilo}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <h4 style={titleEstilo} title={movie.Title}>{movie.Title}</h4>
      <p style={metaEstilo}>{movie.Year} · {movie.CustomGenre}</p>
      
      <button 
        onClick={() => onToggleFavorite(movie.imdbID)}
        style={buttonEstilo}
        title={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>
    </div>
  );
}

export default React.memo(MovieCard);