




import React from 'react';
import ProductCard from './card';


const dummyProducts = [
  { id: 1, name: 'Apple', price: 50 },
  { id: 2, name: 'Banana', price: 30 },
  { id: 3, name: 'Orange', price: 40 }
];

const ProductList = ({ onAddToCart }) => (
  <div style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
    {dummyProducts.map(product => (
      <ProductCard
        key={product.id}
        product={product}
        onAddToCart={onAddToCart}
      />
    ))}
  </div>
);

export default ProductList;
