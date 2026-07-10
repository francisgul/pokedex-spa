import React from 'react';

function PokemonCard({ data, favorites, setFavorites }) {
  if (!data) {
    return (
      <div style={{ 
        backgroundColor: '#303030', 
        color: '#ff4444', 
        padding: '15px', 
        borderRadius: '10px', 
        textAlign: 'center',
        fontSize: '0.85rem',
        border: '2px solid #8b0000'
      }}>
        ERROR: POKÉMON NO REGISTRADO
      </div>
    );
  }

  const isFavorite = Array.isArray(favorites) && favorites.some((fav) => fav.id === data.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter((fav) => fav.id !== data.id));
    } else {
      setFavorites([
        ...favorites, 
        { id: data.id, name: data.name, type: data.type }
      ]);
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#dedede',
      border: '4px solid #b0b0b0', 
      padding: '15px', 
      borderRadius: '10px', 
      boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)'
    }}>
      <div style={{
        backgroundColor: '#304830',
        borderRadius: '5px',
        padding: '10px',
        textAlign: 'center',
        border: '3px solid #505050',
        marginBottom: '10px'
      }}>
        <img 
          src={data.image || ''} 
          alt={data.name || 'pokemon'} 
          style={{ width: '120px', height: '120px', imageRendering: 'pixelated' }} 
        />
      </div>

      <div style={{ backgroundColor: '#51ad60', color: '#000000', padding: '10px', borderRadius: '5px', fontSize: '0.85rem' }}>
        <p style={{ margin: '0 0 4px 0', textTransform: 'uppercase', fontWeight: 'bold' }}>NOMBRE: {data.name || ''}</p>
        <p style={{ margin: '0 0 4px 0' }}>NÚMERO: #{data.id || ''}</p>
        <p style={{ margin: '0', textTransform: 'uppercase' }}>TIPO: {data.type || ''}</p>
      </div>
      
      <button 
        onClick={toggleFavorite} 
        style={{ 
          width: '100%',
          padding: '8px', 
          marginTop: '10px',
          backgroundColor: isFavorite ? '#ff4444' : '#4caf50', 
          color: '#ffffff', 
          border: 'none', 
          borderRadius: '5px', 
          fontWeight: 'bold',
          cursor: 'pointer',
          fontFamily: 'monospace',
          boxShadow: isFavorite ? '0 4px #b32424' : '0 4px #2e7d32'
        }}
      >
        {isFavorite ? 'ELIMINAR' : 'GUARDAR'}
      </button>
    </div>
  );
}

export default PokemonCard;
