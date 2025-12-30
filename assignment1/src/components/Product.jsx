import React from 'react';
import Card from './Card';

const Product = ({ title, price }) => {
  return (
    <Card>
      <h3 style={{ margin: '0 0 10px 0', color: 'black' }}>{title}</h3>
      <p style={{ color: 'green', fontWeight: 'bold' }}>
        Fiyat: ${price}
      </p>
    </Card>
  );
};

export default Product;
