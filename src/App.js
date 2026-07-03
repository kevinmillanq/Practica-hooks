import React, { useReducer, useEffect, useState, useMemo } from 'react';
import { movieReducer } from './movieReducer';
import { useLocalStorage } from './useLocalStorage';
import { useTheme } from './ThemeContext';
import MovieSearch from './MovieSearch';

const initialState = {
  movies: [],
  loading: false
};

function App() {
  const { tema, toggleTema } = useTheme();
  const [favorites, setFavorites] = useLocalStorage('favorites_list', []);
  const [state, dispatch] = useReducer(movieReducer, initialState);

  const [buscar, setBuscar] = useState('Marvel'); 
  const [terminoInput, setTerminoInput] = useState('Marvel');

  // Consumo de API Real con fetch
  useEffect(() => {
    if (!buscar.trim()) return;
    dispatch({ type: 'SET_LOADING' });

    fetch(`https://www.omdbapi.com/?s=${buscar}&apikey=4399b9c`)
      .then(res => res.json())
      .then(data => {
        if (data.Search) {
          // Asignamos géneros ficticios para emular exactamente la interfaz de la captura
          const generosSimulados = ['Drama', 'Fantasía', 'Crimen', 'Comedia', 'Ciencia Ficción', 'Acción', 'Romance'];
          const modificadas = data.Search.map((m, index) => ({
            ...m,
            CustomGenre: generosSimulados[index % generosSimulados.length]
          }));
          dispatch({ type: 'SET_MOVIES', payload: modificadas });
        } else {
          dispatch({ type: 'SET_MOVIES', payload: [] });
        }
      })
      .catch(err => {
        console.error(err);
        dispatch({ type: 'SET_MOVIES', payload: [] });
      });
  }, [buscar]);

  const handleBuscarClick = () => {
    setBuscar(terminoInput);
  };

  const handleToggleFavorite = (imdbID) => {
    const updated = favorites.includes(imdbID)
      ? favorites.filter(id => id !== imdbID)
      : [...favorites, imdbID];
    setFavorites(updated);
  };

  // El diseño de la captura muestra todo unificado
  const filtrados = useMemo(() => {
    return state.movies;
  }, [state.movies]);

  // Estilos dinámicos para el contenedor global según el tema
  const contenedorEstilo = {
    padding: '30px',
    background: tema === 'oscuro' ? '#0f172a' : '#f0f4f8',
    color: tema === 'oscuro' ? '#fff' : '#002855',
    minHeight: '100vh',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    display: 'flex',
    justifyContent: 'center'
  };

  const tarjetaMainEstilo = {
    width: '100%',
    maxWidth: '1100px',
    background: tema === 'oscuro' ? '#1e293b' : '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  };

  return (
    <div style={contenedorEstilo}>
      <div style={tarjetaMainEstilo}>
        
        {/* Encabezado */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '22px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', color: tema === 'oscuro' ? '#ffffff' : '#002b5c' }}>
            🎬 Buscador de Películas
          </h2>
          <button 
            onClick={toggleTema} 
            style={{ 
              padding: '8px 16px', 
              background: '#002b5c', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '20px', 
              fontWeight: '600', 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '14px'
            }}
          >
            🌗 Cambiar tema
          </button>
        </header>

        {/* Barra de búsqueda integrada */}
        <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
          <input 
            type="text" 
            value={terminoInput} 
            onChange={(e) => setTerminoInput(e.target.value)} 
            placeholder="Buscar por título..."
            style={{ 
              flex: 1, 
              padding: '12px 20px', 
              borderRadius: '25px', 
              border: '1px solid #d1d5db', 
              outline: 'none',
              fontSize: '15px',
              background: tema === 'oscuro' ? '#334155' : '#fff',
              color: tema === 'oscuro' ? '#fff' : '#000'
            }}
          />
          <button 
            onClick={handleBuscarClick}
            style={{ 
              padding: '12px 30px', 
              background: '#007f3d', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '25px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              fontSize: '15px'
            }}
          >
            Buscar
          </button>
        </div>

        {/* Cuerpo o Rejilla de Contenido */}
        {state.loading ? (
          <p style={{ textAlign: 'center', padding: '20px' }}>Cargando datos desde la API...</p>
        ) : (
          <MovieSearch 
            movies={filtrados} 
            favorites={favorites} 
            onToggleFavorite={handleToggleFavorite} 
          />
        )}

        {/* Footer indicador de Favoritos */}
        <div style={{ marginTop: '10px' }}>
          <span style={{ 
            background: tema === 'oscuro' ? '#334155' : '#e2e8f0', 
            color: tema === 'oscuro' ? '#fff' : '#4a5568',
            padding: '8px 16px', 
            borderRadius: '15px', 
            fontSize: '14px',
            fontWeight: '500'
          }}>
            Favoritos: {favorites.length}
          </span>
        </div>

      </div>
    </div>
  );
}

export default App;