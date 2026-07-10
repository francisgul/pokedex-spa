import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import PokemonCard from './components/PokemonCard';
import Favorites from './components/Favorites';

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [searchTerm, setSearchTerm] = useState('pikachu');
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPokemon = async () => {
      if (!searchTerm) return;
      setLoading(true);
      try {
        const response = await fetch('./pokemon.json');
        if (!response.ok) {
          throw new Error('Error al cargar la base de datos');
        }
        const data = await response.json();
        
        if (Array.isArray(data)) {
          const found = data.find(p => p.name === searchTerm.toLowerCase().trim());
          setPokemon(found || null);
        } else {
          setPokemon(null);
        }
      } catch (error) {
        console.error(error);
        setPokemon(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [searchTerm]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('pokedex_favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  useEffect(() => {
    if (favorites.length > 0) {
      localStorage.setItem('pokedex_favorites', JSON.stringify(favorites));
    }
  }, [favorites]);

  return (
    <div style={{ 
      backgroundColor: '#222222', 
      minHeight: '100vh', 
      fontFamily: 'monospace', 
      padding: '20px',
      color: '#ffffff',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{ 
        width: '100%',
        maxWidth: '450px', 
        backgroundColor: '#dc0d2d', 
        borderRadius: '20px', 
        boxShadow: '0 15px 30px rgba(0,0,0,0.5)', 
        padding: '25px',
        border: '4px solid #8b0000',
        boxSizing: 'border-box'
      }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', alignItems: 'center' }}>
          <div style={{ width: '50px', height: '50px', backgroundColor: '#00bfff', borderRadius: '50%', border: '4px solid #ffffff', boxShadow: '0 0 10px #00bfff' }}></div>
          <div style={{ width: '15px', height: '15px', backgroundColor: '#ff0000', borderRadius: '50%', border: '2px solid #ffffff' }}></div>
          <div style={{ width: '15px', height: '15px', backgroundColor: '#ffff00', borderRadius: '50%', border: '2px solid #ffffff' }}></div>
          <div style={{ width: '15px', height: '15px', backgroundColor: '#00ff00', borderRadius: '50%', border: '2px solid #ffffff' }}></div>
        </div>

        <div style={{ borderTop: '4px solid #8b0000', paddingTop: '15px' }}>
          <Header />
          <SearchBar onSearch={setSearchTerm} />
          {loading ? (
            <p style={{ textAlign: 'center', color: '#ffff00' }}>Cargando datos...</p>
          ) : (
            <PokemonCard data={pokemon} favorites={favorites} setFavorites={setFavorites} />
          )}
          <Favorites favorites={favorites} />
        </div>
      </div>
    </div>
  );
}

export default App;
