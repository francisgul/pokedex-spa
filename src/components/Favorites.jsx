import React, { useMemo, useState } from 'react';

function Favorites({ favorites }) {
  const [filterType, setFilterType] = useState('all');

  const filteredFavorites = useMemo(() => {
    if (filterType === 'all') {
      return favorites;
    }
    return favorites.filter(fav => fav.type === filterType);
  }, [favorites, filterType]);

  const uniqueTypes = useMemo(() => {
    const types = favorites.map(fav => fav.type);
    return ['all', ...new Set(types)];
  }, [favorites]);

  return (
    <section style={{ 
      marginTop: '20px',
      backgroundColor: '#282424',
      padding: '12px',
      borderRadius: '10px',
      border: '2px solid #8b0000'
    }}>
      <h3 style={{ color: '#ffffff', margin: '0 0 10px 0', fontSize: '1rem', letterSpacing: '1px' }}>
        DATOS DE FAVORITOS
      </h3>
      
      <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '0.75rem', color: '#a0a0a0' }}>FILTRAR:</span>
        <select 
          value={filterType} 
          onChange={(e) => setFilterType(e.target.value)}
          style={{
            padding: '4px',
            borderRadius: '3px',
            border: '1px solid #666666',
            fontSize: '0.8rem',
            outline: 'none',
            backgroundColor: '#303030',
            color: '#ffffff',
            cursor: 'pointer',
            fontFamily: 'monospace'
          }}
        >
          {uniqueTypes.map(type => (
            <option key={type} value={type}>
              {type === 'all' ? 'TODOS' : type.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {filteredFavorites.length === 0 ? (
        <p style={{ color: '#666666', fontSize: '0.75rem', textAlign: 'center', margin: '10px 0' }}>
          LISTA VACÍA
        </p>
      ) : (
        <ul style={{ 
          listStyleType: 'none', 
          padding: 0, 
          margin: 0, 
          maxHeight: '120px',
          overflowY: 'auto'
        }}>
          {filteredFavorites.map(fav => (
            <li key={fav.id} style={{ 
              textTransform: 'uppercase',
              backgroundColor: '#303030',
              padding: '6px 10px',
              borderRadius: '4px',
              fontSize: '0.8rem',
              color: '#ffff00',
              marginBottom: '5px',
              display: 'flex',
              justifyContent: 'space-between',
              borderLeft: '3px solid #ffff00'
            }}>
              <span>{fav.name}</span>
              <span style={{ color: '#888888', fontSize: '0.7rem' }}>{fav.type}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Favorites;
