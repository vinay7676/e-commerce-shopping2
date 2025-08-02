import React from 'react';
import './Cart.css';
import { Link } from 'react-router-dom';

function Cart({ cart, removeFromCart }) {
  const totalPrice = cart.reduce((sum, item) => {
    const price = Number(item.price.replace(/[^0-9.-]+/g,""));
    return sum + (price * item.quantity);
  }, 0);

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty. <Link to="/shop">Continue shopping</Link></p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} width="100" />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.price} × {item.quantity}</p>
                  <button onClick={() => removeFromCart(item.name)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <h3>Total: ₹{totalPrice.toLocaleString('en-IN')}</h3>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;