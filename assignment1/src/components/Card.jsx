import React from 'react';

const Card = ({ children }) => {
  const styles = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    margin: '10px 0',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  return (
    <div style={styles}>
      {children}
    </div>
  );
};

export default Card;
