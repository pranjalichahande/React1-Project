import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Success from "./components/Success";
/*import Home from "./components/Home";*/


function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    const exist = cartItems.find((x) => x.id === product.id);
    if (exist) {
      setCartItems(
        cartItems.map((x) =>
          x.id === product.id ? { ...exist, qty: exist.qty + 1 } : x
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
  };

  const decreaseQty = (id) => {
    const exist = cartItems.find((x) => x.id === id);
    if (exist.qty === 1) {
      setCartItems(cartItems.filter((x) => x.id !== id));
    } else {
      setCartItems(
        cartItems.map((x) =>
          x.id === id ? { ...exist, qty: exist.qty - 1 } : x
        )
      );
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((x) => x.id !== id));
  };

  return (
    <Router>
      {/* Global Navbar with Back Button */}
      <Navbar cartItems={cartItems} />

      <Routes>
        {/*<Route path="/" element={<Home addToCart={addToCart} />} />*/}
        <Route path="/" element={<ProductList addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              addToCart={addToCart}
              decreaseQty={decreaseQty}
              removeFromCart={removeFromCart}
            />
          }
        />
        <Route
          path="/checkout"
          element={<Checkout cartItems={cartItems} />}
        />
        <Route path="/success" element={<Success />} />
      </Routes>
    </Router>
  );
}

export default App;
