import React from 'react';

const Navbar = ({ cartCount }) => (
  <nav style={{ padding: '10px', background: '#eee' }}>
    🛒 Cart: {cartCount} items
  </nav>
);

export default Navbar;
