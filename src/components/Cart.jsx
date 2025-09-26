import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Cart({ cartItems, addToCart, decreaseQty, removeFromCart }) {
  const navigate = useNavigate();
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul className="list-group">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{item.name}</strong> <br />
                  Price: ₹{item.price} × {item.qty} ={" "}
                  <strong>₹{item.price * item.qty}</strong>
                </div>
                <div>
                  <button
                    className="btn btn-sm btn-secondary me-2"
                    onClick={() => decreaseQty(item.id)}
                  >
                    -
                  </button>
                  <button
                    className="btn btn-sm btn-success me-2"
                    onClick={() => addToCart(item)}
                  >
                    +
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <h4 className="mt-3">Total: ₹{total}</h4>
          <Link to="/checkout" className="btn btn-primary mt-3">
            Proceed to Checkout
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;
