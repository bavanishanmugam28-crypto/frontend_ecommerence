import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, clearError } from "../features/auth/authSlice";
import { setUser } from "../features/cart/cartSlice";
import { useNavigate, Link } from "react-router-dom";
import { LogIn, UserCircle, ShieldCheck, Mail, Lock } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoggedIn, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(setUser(email || "guest"));
      navigate("/products");
    }
  }, [isLoggedIn, dispatch, navigate, email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  const handleAdminLogin = () => {
    const adminEmail = "admin@gmail.com";
    const adminPassword = "admin123";
    setEmail(adminEmail);
    setPassword(adminPassword);
    dispatch(login({ email: adminEmail, password: adminPassword }));
  };

  const handleGuestLogin = () => {
    const guestUser = { email: "guest", role: "guest" };
    dispatch(login(guestUser));
    dispatch(setUser("guest"));
    navigate("/products");
  };

  return (
    <div className="login-page-wrapper d-flex align-items-center justify-content-center min-vh-100">
      <div className="glass-panel login-card p-4 p-md-5 shadow-lg">
        {/* Header Icon */}
        <div className="text-center mb-4">
          <div className="login-icon-circle mx-auto mb-3" style={{ background: 'linear-gradient(135deg, #00d2ff, #3a7bd5)' }}>
            <LogIn size={32} className="text-white" />
          </div>
          <h2 className="fw-bold brand-text">Welcome Back</h2>
          <p className="small text-muted">Enter your details to access your account</p>
        </div>

        {error && (
          <div className="alert alert-danger border-0 text-center py-2 shadow-sm" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className="mb-3">
            <label className="form-label fw-bold text-primary d-flex align-items-center gap-2 small mb-2">
              <Mail size={14} /> Email Address
            </label>
            <input
              type="email"
              className="form-control modern-input"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                dispatch(clearError());
              }}
              required
            />
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label className="form-label fw-bold text-primary d-flex align-items-center gap-2 small mb-2">
              <Lock size={14} /> Password
            </label>
            <input
              type="password"
              className="form-control modern-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                dispatch(clearError());
              }}
              required
            />
          </div>

          <button className="btn btn-primary-glow w-100 py-3 fw-bold mb-3 shadow-sm">
            Sign In
          </button>
        </form>

        <div className="divider-text mb-4 text-muted"><span className="px-2">OR QUICK ACCESS</span></div>

        <div className="d-flex gap-2 mb-4">
          <button className="btn btn-outline-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2 fw-semibold" onClick={handleAdminLogin}>
            <ShieldCheck size={18} /> Admin
          </button>
          <button className="btn btn-outline-info w-100 py-2 d-flex align-items-center justify-content-center gap-2 fw-semibold" onClick={handleGuestLogin}>
            <UserCircle size={18} /> Guest
          </button>
        </div>

        <p className="mt-3 text-center mb-0 small text-muted">
          Don't have an account? 
          <Link to="/signup" className="ms-2 text-primary fw-bold text-decoration-none hover-underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;