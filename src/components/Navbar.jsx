import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cartItems }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm fixed-top">
      <div className="container d-flex justify-content-between">
        {/* Brand / Logo */}
        <Link className="navbar-brand" to="/">
          💻 ElectroWorld
        </Link>

        <div>
          {/* Home Button */}
          <Link to="/" className="btn btn-outline-warning me-2">
            ⌂ Home
          </Link>

          {/* Cart Button */}
          <Link to="/cart" className="btn btn-primary">
            Cart ({cartItems.length})
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;


