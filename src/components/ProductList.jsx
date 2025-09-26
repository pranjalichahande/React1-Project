import React from "react";
import { useNavigate } from "react-router-dom";

function ProductList({ addToCart }) {
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "iPhone 14", price: 69999, img: "https://m.media-amazon.com/images/I/71yzJoE7WlL._SX679_.jpg" },
    { id: 2, name: "Samsung Galaxy S23", price: 64999, img: "https://m.media-amazon.com/images/I/61RZDb2mQxL._SX679_.jpg" },
    { id: 3, name: "OnePlus 11", price: 59999, img: "https://m.media-amazon.com/images/I/71K84j2O8wL._SX679_.jpg" },
    { id: 4, name: "MacBook Air M2", price: 119999, img: "https://m.media-amazon.com/images/I/71jG+e7roXL._SX679_.jpg" },
    { id: 5, name: "Sony WH-1000XM5 Headphones", price: 29999, img: "https://m.media-amazon.com/images/I/51aXvjzcukL._UF1000,1000_QL80_.jpg" },
    { id: 6, name: "Apple Watch Series 8", price: 45999, img: "https://m.media-amazon.com/images/I/71rhrO49SmL._SX679_.jpg" },
    { id: 7, name: "Canon EOS R50 Camera", price: 75999, img: "https://m.media-amazon.com/images/I/81LskAU5h1L.jpg" },
    { id: 8, name: "Nintendo Switch OLED", price: 34999, img: "https://gameloot.in/wp-content/uploads/2021/10/Nintendo-Switch-OLED-Console-64GB-White-Joy-Con.jpg" },
  ];

  // Handle Buy Now (Add to cart + Redirect)
  const handleBuyNow = (product) => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <div className="container mt-4 pt-5">
      <h2 className="text-center mb-4">🔥 Trending Products 🔥</h2>
      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm border-0">
              <img
                src={product.img}
                className="card-img-top"
                alt={product.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text text-success fw-bold">₹{product.price}</p>

                <div className="d-flex gap-2 mt-auto">
                  <button
                    className="btn btn-primary flex-fill"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart 🛒
                  </button>
                  <button
                    className="btn btn-warning flex-fill"
                    onClick={() => handleBuyNow(product)}
                  >
                    Buy Now ⚡
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
