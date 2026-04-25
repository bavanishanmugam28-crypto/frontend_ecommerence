import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist } from "../features/wishlist/wishlistSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Pulling Auth State
  const { user, isLoggedIn } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.cart);
  const wishlistItems = useSelector((state) => state.wishlist.wishlist);

  // STRICT RESTRICTIONS LOGIC
  // We check if the user exists and isn't a guest/admin
  const canShop = isLoggedIn && user && user.role !== "guest" && user.email !== "admin@gmail.com";
  const isAdmin = user?.email === "admin@gmail.com";

  const cartItem = cartItems.find((item) => item.id === product.id);
  const cartQuantity = cartItem ? cartItem.quantity : 0;
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  // The Restriction "Guard"
  const handleProtectedAction = (e, actionType, actionDispatch) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isLoggedIn || (user && user.role === "guest")) {
      alert(`Access Denied: You must login to use the ${actionType}.`);
      navigate("/login");
      return;
    }

    if (isAdmin) {
      alert("Admin restricted: You cannot add items to cart/wishlist.");
      return;
    }

    // Only if above conditions are met, do we dispatch
    actionDispatch();
  };

  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      {/* RESTORED: Your original card classes */}
      <div className="card h-100 shadow-sm border-0 transition-hover">
        
        {/* Product Image */}
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            className="card-img-top p-2"
            alt={product.name}
            style={{ height: "200px", objectFit: "contain" }}
          />
        </Link>

        <div className="card-body text-center d-flex flex-column">
          <Link
            to={`/product/${product.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <h6 className="card-title fw-semibold text-truncate">
              {product.name}
            </h6>
          </Link>

          {/* Rating */}
          <div className="mb-1 small">
            <span className="text-warning">
              ★ {product.rating?.rate || "0.0"}
            </span>
            <span className="text-muted ms-1">
              ({product.rating?.count || 0})
            </span>
          </div>

          {/* Price */}
          <p className="text-success fw-bold fs-5 mb-1">
            ₹{product.price}
          </p>



          <div className="mt-3">
            {/* RESTRICTED: Add to Cart */}
            <button
              className={`btn ${cartQuantity > 0 ? "btn-success" : "btn-primary"} btn-sm me-2 w-100 mb-2`}
              onClick={(e) => handleProtectedAction(e, "Cart", () => dispatch(addToCart(product)))}
            >
              <i className="bi bi-cart-plus me-1"></i>
              {cartQuantity > 0 ? `Added (${cartQuantity})` : "Add to Cart"}
            </button>

            {/* RESTRICTED: Wishlist */}
            <button
              className={`btn ${isWishlisted ? "btn-danger" : "btn-outline-danger"} btn-sm w-100`}
              onClick={(e) => handleProtectedAction(e, "Wishlist", () => dispatch(addToWishlist(product)))}
            >
              {isWishlisted ? "❤ Wishlisted" : "❤ Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;