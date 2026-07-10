import React, { useState } from 'react';

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ 
      display: 'flex', 
      gap: '8px', 
      marginBottom: '15px'
    }}>
      <input
        type="text"
        placeholder="Nombre..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ 
          padding: '10px', 
          width: '100%', 
          borderRadius: '5px', 
          border: '2px solid #a0a0a0',
          fontSize: '0.9rem',
          outline: 'none',
          backgroundColor: '#303030',
          color: '#ffffff',
          fontFamily: 'monospace'
        }}
      />
      <button 
        type="submit" 
        style={{ 
          padding: '10px 15px', 
          backgroundColor: '#2575fc', 
          color: '#ffffff', 
          border: 'none', 
          borderRadius: '5px', 
          fontSize: '0.9rem',
          fontWeight: 'bold',
          cursor: 'pointer',
          fontFamily: 'monospace',
          boxShadow: '0 4px #1a56c2'
        }}
      >
        GO
      </button>
    </form>
  );
}

export default SearchBar;

