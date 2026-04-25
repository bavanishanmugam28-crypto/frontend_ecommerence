import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice"; // Import clearCart
import { User, MapPin, Truck, ArrowRight, CreditCard, Banknote } from "lucide-react";

function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card"); // Default to Card

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (paymentMethod === "cod") {
      // ⭐ Logic for COD: Clear cart immediately and skip to Thanks
      dispatch(clearCart());
      navigate("/thanks", { state: { method: "Cash on Delivery" } });
    } else {
      // Proceed to Payment Page for Card/Online payments
      navigate("/payment");
    }
  };

  return (
    <div className="login-page-wrapper d-flex align-items-center justify-content-center min-vh-100">
      <div className="glass-panel login-card p-4 p-md-5 shadow-lg" style={{ maxWidth: "550px" }}>
        
        <div className="text-center mb-4">
          <div className="login-icon-circle mx-auto mb-3" style={{ background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)' }}>
            <Truck size={32} className="text-white" />
          </div>
          <h2 className="fw-bold brand-text">Checkout</h2>
          <p className="small text-muted">Confirm your details and payment method</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Shipping Info */}
          <div className="mb-3">
            <label className="form-label fw-bold text-primary small d-flex align-items-center gap-2">
              <User size={14} /> Full Name
            </label>
            <input type="text" className="form-control modern-input" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold text-primary small d-flex align-items-center gap-2">
              <MapPin size={14} /> Delivery Address
            </label>
            <textarea className="form-control modern-input" rows="2" required value={address} onChange={(e) => setAddress(e.target.value)}></textarea>
          </div>

          {/* 💳 Payment Method Selection */}
          <div className="mb-4">
            <label className="form-label fw-bold text-primary small mb-3">Select Payment Method</label>
            <div className="d-grid gap-2">
              
              {/* Card Option */}
              <div 
                className={`p-3 border rounded-3 d-flex align-items-center justify-content-between cursor-pointer ${paymentMethod === 'card' ? 'border-primary bg-primary-subtle' : ''}`}
                onClick={() => setPaymentMethod('card')}
                style={{ cursor: 'pointer' }}
              >
                <div className="d-flex align-items-center gap-3">
                  <CreditCard size={20} className={paymentMethod === 'card' ? 'text-primary' : 'text-muted'} />
                  <span className={paymentMethod === 'card' ? 'fw-bold' : ''}>Online Payment / Card</span>
                </div>
                <input type="radio" checked={paymentMethod === 'card'} readOnly />
              </div>

              {/* COD Option */}
              <div 
                className={`p-3 border rounded-3 d-flex align-items-center justify-content-between cursor-pointer ${paymentMethod === 'cod' ? 'border-success bg-success-subtle' : ''}`}
                onClick={() => setPaymentMethod('cod')}
                style={{ cursor: 'pointer' }}
              >
                <div className="d-flex align-items-center gap-3">
                  <Banknote size={20} className={paymentMethod === 'cod' ? 'text-success' : 'text-muted'} />
                  <span className={paymentMethod === 'cod' ? 'fw-bold' : ''}>Cash on Delivery (COD)</span>
                </div>
                <input type="radio" checked={paymentMethod === 'cod'} readOnly />
              </div>

            </div>
          </div>

          <button type="submit" className="btn btn-primary-glow w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2">
            {paymentMethod === 'cod' ? "Place Order (COD)" : "Proceed to Payment"} <ArrowRight size={18} />
          </button>
        </form>

      </div>
    </div>
  );
}

export default Checkout;