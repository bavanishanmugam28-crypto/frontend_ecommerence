import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { setSearch } from "../features/products/productSlice";
import { 
  ShoppingCart, Heart, User, Search, LogOut, 
  LayoutDashboard, Package, ChevronDown, Menu 
} from "lucide-react";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isLoggedIn } = useSelector((state) => state.auth);
  const cartCount = useSelector((state) => state.cart?.cart?.length || 0);
  const wishlistCount = useSelector((state) => state.wishlist?.wishlist?.length || 0);

  const [searchText, setSearchText] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const isAdmin = user?.email === "admin@gmail.com";

  const categories = [
    "Women", "Men", "Electronics", "Home", "Footwear", 
    "Medicine", "Baby", "Fancy", "Stationary", "Grocery"
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Force Light Theme on mount
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "light");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearch(searchText));
    if (location.pathname !== "/products") navigate("/products");
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className={`fixed-top transition-all ${scrolled ? "nav-glass shadow-sm" : "bg-white"}`}>
      {/* --- MAIN NAVBAR --- */}
      <nav className="navbar navbar-expand-lg py-2">
        <div className="container">
          {/* 1. Logo */}
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/products">
            <div className="logo-icon">H</div>
            <span className="brand-text">Happie<span className="text-primary">Shop</span></span>
          </Link>

          {/* 2. Desktop Search */}
          <div className="search-container d-none d-lg-block mx-lg-4">
            <form onSubmit={handleSearch} className="position-relative">
              <input
                type="text"
                className="search-input"
                placeholder="Search for products, brands and more..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
              <button type="submit" className="search-icon-btn">
                <Search size={18} />
              </button>
            </form>
          </div>

          {/* 3. Right Icons (Removed Sun/Moon Toggle) */}
          <div className="d-flex align-items-center gap-1 gap-md-3 ms-auto ms-lg-0 order-lg-3">
            <Link to="/wishlist" className="nav-icon-link position-relative">
              <Heart size={22} />
              {wishlistCount > 0 && <span className="dot-badge">{wishlistCount}</span>}
            </Link>

            <Link to="/cart" className="nav-icon-link position-relative me-2">
              <ShoppingCart size={22} />
              {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
            </Link>

            <button className="navbar-toggler border-0 p-0" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
              <Menu size={26} />
            </button>
          </div>

          {/* 4. Auth & Dropdown */}
          <div className="collapse navbar-collapse order-lg-4 flex-grow-0" id="navContent">
            <div className="d-lg-none mt-3 mb-2">
              <form onSubmit={handleSearch} className="position-relative">
                <input
                  type="text"
                  className="search-input w-100"
                  placeholder="Search products..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </form>
            </div>

            <ul className="navbar-nav align-items-center gap-2 gap-lg-3 py-3 py-lg-0">
              {isLoggedIn ? (
                <li className="nav-item dropdown w-100">
                  <button className="user-dropdown-toggle w-100" data-bs-toggle="dropdown">
                    <div className="user-avatar">{user.email[0].toUpperCase()}</div>
                    <span className="small d-lg-none">{user.email}</span>
                    <ChevronDown size={14} className="ms-auto" />
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end custom-dropdown border-0 shadow-lg animate-fade-in">
                    <li><Link className="dropdown-item" to="/profile"><User size={16} /> Profile</Link></li>
                    <li><Link className="dropdown-item" to="/orders"><Package size={16} /> Orders</Link></li>
                    {isAdmin && (
                      <li><Link className="dropdown-item text-primary fw-bold" to="/admin"><LayoutDashboard size={16} /> Admin Panel</Link></li>
                    )}
                    <li><hr className="dropdown-divider" /></li>
                    <li><button className="dropdown-item text-danger" onClick={handleLogout}><LogOut size={16} /> Logout</button></li>
                  </ul>
                </li>
              ) : (
                <li className="nav-item d-flex gap-2 w-100 justify-content-center">
                  <Link to="/login" className="btn-login px-3">Login</Link>
                  <Link to="/signup" className="btn-signup px-3">Sign Up</Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* --- CATEGORY STRIP --- */}
      <div className="category-strip d-none d-lg-block">
        <div className="container d-flex justify-content-center gap-4">
          <Link to="/products" className="strip-link fw-bold text-primary">All Products</Link>
          {categories.map((cat) => (
            <Link key={cat} to={`/category/${cat.toLowerCase()}`} className="strip-link">
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Navbar;