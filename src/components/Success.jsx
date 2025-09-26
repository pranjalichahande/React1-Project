import React from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";

function Success() {
  const navigate = useNavigate();
  const location = useLocation();
  const { form, total } = location.state || {};

  return (
    <div className="container mt-5 text-center">
      <h2 className="text-success">✅ Payment Successful!</h2>
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {form && (
        <div className="mt-3">
          <p><strong>Name:</strong> {form.name}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Address:</strong> {form.address}</p>
          <p><strong>Total Paid:</strong> ₹{total}</p>
        </div>
      )}
      <Link to="/" className="btn btn-primary mt-3">
        Continue Shopping
      </Link>
    </div>
  );
}

export default Success;
