import React from 'react';

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>CMF</div>
      <button 
        style={styles.button}
        onMouseOver={e => {
            e.currentTarget.style.backgroundColor = '#ffffff';
            e.currentTarget.style.color = '#000000';
        }}
        onMouseOut={e => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#ffffff';
        }}
      >Buy Now</button>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    padding: '1.5rem 4rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 100,
    background: 'rgba(10, 10, 10, 0.8)',
    backdropFilter: 'blur(10px)',
    pointerEvents: 'none',
    borderBottom: '1px solid rgba(255,255,255,0.05)'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    letterSpacing: '3px',
    color: '#ffffff',
    pointerEvents: 'auto',
    fontFamily: '"Inter", sans-serif'
  },
  button: {
    background: 'transparent',
    color: '#ffffff',
    border: '1px solid #ffffff',
    padding: '0.5rem 1.5rem',
    borderRadius: '30px',
    fontSize: '0.85rem',
    fontWeight: '500',
    cursor: 'pointer',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    pointerEvents: 'auto',
    transition: 'all 0.3s ease',
    fontFamily: '"Inter", sans-serif'
  }
};

export default Navbar;
