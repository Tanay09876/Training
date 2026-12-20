import React from 'react';
import AddToCart from './AddToCart';

const products = [
  { id: 1, name: 'Phone' },
  { id: 2, name: 'Laptop' },
  { id: 3, name: 'Headphones' }
];

const ProductList = () => {
  return (
    <div className="m-4">
      <h2 className="text-xl font-bold mb-4">Products</h2>
      {products.map(product => (
        <div key={product.id} className="mb-2">
          <span className="mr-4">{product.name}</span>
          <AddToCart product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductList;
