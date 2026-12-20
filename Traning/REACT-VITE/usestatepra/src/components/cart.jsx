


import React from 'react';

const Cart = ({ items }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: '1rem' }}>
      <h2>🧺 Cart</h2>
      {items.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                {item.name} - ₹{item.price}
              </li>
            ))}
          </ul>
          <hr style={{ margin: '10px 0' }} />
          <p><strong>Total Items:</strong> {items.length}</p>
          <p><strong>Total Price:</strong> ₹{total}</p>
        </>
      )}
    </div>
  );
};

export default Cart;
