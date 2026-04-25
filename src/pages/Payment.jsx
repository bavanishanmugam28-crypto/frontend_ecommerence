import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { CreditCard, Lock, ShieldCheck, ArrowRight } from "lucide-react";

function Payment() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Get cart total from Redux to show the user what they are paying
  const cartItems = useSelector((state) => state.cart.cart);
  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const [loading, setLoading] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate a professional network delay (1.5 seconds)
    setTimeout(() => {
      dispatch(clearCart());
      setLoading(false);
      navigate("/thanks");
    }, 1500);
  };

  return (
    <div className="login-page-wrapper d-flex align-items-center justify-content-center min-vh-100">
      <div className="glass-panel login-card p-4 p-md-5 shadow-lg" style={{ maxWidth: '500px' }}>
        
        {/* Header Section */}
        <div className="text-center mb-4">
          <div className="login-icon-circle mx-auto mb-3" style={{ background: 'linear-gradient(135deg, #4361ee, #4cc9f0)' }}>
            <CreditCard size={32} className="text-white" />
          </div>
          <h2 className="fw-bold brand-text">Secure Checkout</h2>
          <p className="small text-muted">Complete your purchase safely</p>
        </div>

        {/* Order Summary Mini-Box */}
        <div className="alert bg-light border-0 d-flex justify-content-between align-items-center mb-4 p-3">
          <span className="fw-bold text-secondary text-uppercase small">Total Amount:</span>
          <span className="h4 mb-0 fw-bolder text-primary">₹{totalAmount.toFixed(2)}</span>
        </div>

        <form onSubmit={handlePayment}>
          {/* Card Number */}
          <div className="mb-3">
            <label className="form-label fw-bold text-primary small d-flex align-items-center gap-2">
              <CreditCard size={14} /> Card Details
            </label>
            <input
              type="text"
              className="form-control modern-input mb-2"
              placeholder="1234 5678 9101 1121"
              required
            />
            <div className="row g-2">
              <div className="col-7">
                <input type="text" className="form-control modern-input" placeholder="MM/YY" required />
              </div>
              <div className="col-5">
                <input type="password" className="form-control modern-input" placeholder="CVV" required />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn btn-primary-glow w-100 py-3 fw-bold mb-3 d-flex align-items-center justify-content-center gap-2"
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status"></span>
            ) : (
              <>Process Payment <ArrowRight size={18} /></>
            )}
          </button>
        </form>

        {/* Trust Badges */}
        <div className="d-flex justify-content-center align-items-center gap-3 mt-2 opacity-50">
          <div className="small d-flex align-items-center gap-1">
            <ShieldCheck size={14} /> SSL Secured
          </div>
          <div className="small d-flex align-items-center gap-1">
            <Lock size={14} /> PCI Compliant
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;