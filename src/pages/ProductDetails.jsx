import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist } from "../features/wishlist/wishlistSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isLoggedIn } = useSelector((state) => state.auth);
  const products = useSelector((state) => state.products.products);
  const cartItems = useSelector((state) => state.cart.cart);
  const wishlistItems = useSelector((state) => state.wishlist.wishlist);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2 className="text-center mt-5">Product Not Found</h2>;
  }

  // LOGIC: Check role and status
  const isGuest = user?.role === "guest" || !isLoggedIn;
  const isAdmin = user?.email === "admin@gmail.com";

  const cartItem = cartItems.find((item) => item.id === product.id);
  const cartQuantity = cartItem ? cartItem.quantity : 0;
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  // RESTRICTION GUARD
  const handleProtectedAction = (type, callback) => {
    if (isGuest) {
      alert(`Please login to ${type === 'cart' ? 'add to cart' : 'use wishlist'}.`);
      navigate("/login");
      return;
    }
    if (isAdmin) {
      alert(`Admins cannot ${type === 'cart' ? 'purchase items' : 'save to wishlist'}.`);
      return;
    }
    callback();
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= Math.round(rating) ? "text-warning" : "text-secondary"}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="container mt-5">
      <div className="row align-items-center shadow-sm p-4 rounded bg-white border-0">
        
        {/* 🖼️ Product Image */}
        <div className="col-md-6 text-center">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded transition-hover"
            style={{ maxHeight: "450px", objectFit: "contain" }}
          />
        </div>

        {/* ℹ️ Product Info */}
        <div className="col-md-6">
          <span className="badge bg-secondary mb-2 text-uppercase">{product.category}</span>
          <h2 className="fw-bold brand-text">{product.name}</h2>

          <div className="d-flex align-items-center my-2">
            <div className="fs-4 me-2">
              {renderStars(product.rating?.rate || 0)}
            </div>
            <span className="fw-bold">{product.rating?.rate}</span>
            <span className="text-muted ms-2">({product.rating?.count} reviews)</span>
          </div>

          <h3 className="text-success my-3">₹{product.price}</h3>

          <p className="text-muted lh-lg">
            {product.description}
          </p>

          <hr />

          <div className="mt-4">
            <button
              className={`btn ${cartQuantity > 0 ? "btn-success" : "btn-primary"} btn-lg me-3 px-4 shadow-sm`}
              onClick={() => handleProtectedAction('cart', () => dispatch(addToCart(product)))}
            >
              <i className="bi bi-cart-plus me-2"></i>
              {cartQuantity > 0 ? `In Cart (${cartQuantity})` : "Add to Cart"}
            </button>

            <button
              className={`btn ${isWishlisted ? "btn-danger" : "btn-outline-danger"} btn-lg px-4 shadow-sm`}
              onClick={() => handleProtectedAction('wishlist', () => dispatch(addToWishlist(product)))}
            >
              {isWishlisted ? "❤️ Wishlisted" : "🤍 Add to Wishlist"}
            </button>
          </div>
          
          <p className="mt-3 small text-muted fst-italic">
            * Free delivery available on orders above ₹1000
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;