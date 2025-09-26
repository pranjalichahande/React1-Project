/*import React from "react";
import ProductList from "./ProductList";

function Home({ addToCart }) {
  return (
    <div>
      {/* Carousel Banner */}
      <div id="promoCarousel" className="carousel slide mb-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1587829741301-dc798b83add3"
              className="d-block w-100"
              alt="Big Sale"
              style={{ height: "400px", objectFit: "cover" }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h5>🔥 Mega Electronics Sale</h5>
              <p>Get up to 50% off on latest gadgets</p>
            </div>
          </div>
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1512499617640-c2f999098f11"
              className="d-block w-100"
              alt="Smartphones"
              style={{ height: "400px", objectFit: "cover" }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h5>📱 New Smartphones</h5>
              <p>Check out the trending mobile phones of 2025</p>
            </div>
          </div>
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
              className="d-block w-100"
              alt="Laptops"
              style={{ height: "400px", objectFit: "cover" }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
              <h5>💻 Best Laptops</h5>
              <p>Powerful laptops for work & gaming</p>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#promoCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#promoCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </button>
      </div>

      {/* Products Section */}
      <ProductList addToCart={addToCart} />
    </div>
  );
}

export default Home;
*/