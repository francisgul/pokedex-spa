import React, { useState, useEffect } from 'react';

function Header() {
  const [user, setUser] = useState('Entrenador');

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const userCookie = cookies.find(row => row.startsWith('username='));
    if (userCookie) {
      const value = userCookie.split('=');
      if (value[1]) {
        setUser(value[1]);
      }
    }
  }, []);

  const saveUserCookie = () => {
    const name = prompt('Ingresa tu nombre de usuario:');
    if (name) {
      document.cookie = `username=${name}; max-age=${3600 * 24 * 7}; path=/`;
      setUser(name);
    }
  };

  return (
    <header style={{ 
      backgroundColor: '#282424', 
      padding: '12px', 
      borderRadius: '10px', 
      border: '2px solid #8b0000',
      marginBottom: '15px',
      textAlign: 'center'
    }}>
      <h1 style={{ color: '#ffffff', margin: '0 0 5px 0', fontSize: '1.4rem', letterSpacing: '2px' }}>POKÉDEX</h1>
      <p style={{ margin: '5px 0', color: '#51ad60', fontSize: '0.9rem' }}>ENTRENADOR: {user.toUpperCase()}</p>
      <button 
        onClick={saveUserCookie} 
        style={{ 
          backgroundColor: '#444444', 
          color: '#ffffff', 
          border: '1px solid #666666', 
          padding: '4px 10px', 
          borderRadius: '5px', 
          fontSize: '0.75rem',
          cursor: 'pointer',
          fontFamily: 'monospace'
        }}
      >
        EDITAR PERFIL
      </button>
    </header>
  );
}

export default Header;
