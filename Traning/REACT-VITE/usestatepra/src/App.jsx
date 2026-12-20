


import React, { useState } from 'react';
import Navbar from './components/navbar';
import ProductList from './components/product';
import Cart from './components/cart';

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div>
      <Navbar cartCount={cartItems.length} />
      <ProductList onAddToCart={handleAddToCart} />
      <Cart items={cartItems} />
    </div>
  );
};


export default App;
