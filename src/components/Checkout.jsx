import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout({ cartItems }) {
  const navigate = useNavigate();
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const [form, setForm] = useState({ name: "", email: "", address: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address) {
      alert("Please fill all fields!");
      return;
    }
    navigate("/success", { state: { form, total } });
  };

  return (
    <div className="container mt-4">
      <h2>Checkout</h2>
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h5>Total Amount: ₹{total}</h5>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input type="text" name="name" className="form-control"
            value={form.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" name="email" className="form-control"
            value={form.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Address</label>
          <textarea name="address" className="form-control"
            value={form.address} onChange={handleChange} required></textarea>
        </div>
        <button type="submit" className="btn btn-success">Pay Now</button>
      </form>
    </div>
  );
}

export default Checkout;
