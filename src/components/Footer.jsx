import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>&copy; 2026 CMF. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#fcfcfc',
    color: '#666666',
    padding: '3rem 0',
    textAlign: 'center',
    fontFamily: '"Inter", sans-serif',
    borderTop: '1px solid #eaeaea'
  },
  text: {
    fontSize: '0.9rem',
    letterSpacing: '1px',
    fontWeight: '400'
  }
};

export default Footer;
