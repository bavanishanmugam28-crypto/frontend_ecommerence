import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../features/wishlist/wishlistSlice";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

function Wishlist() {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.wishlist);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Wishlist ❤️</h2>

      {wishlist.length === 0 ? (
        <div className="text-center mt-5">
          <p className="fs-5">Your wishlist is empty</p>
          <Link to="/products" className="btn btn-primary mt-3">
            Go to Products
          </Link>
        </div>
      ) : (
        <>
          <div className="row">
            {wishlist.map((item) => (
              <div key={item.id} className="col-md-3 mb-4">
                <div className="card h-100 shadow-sm rounded">
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />

                  <div className="card-body text-center d-flex flex-column justify-content-between">
                    <div>
                      <h6 className="fw-bold">{item.name}</h6>
                      <p className="text-success fw-bold">₹{item.price}</p>
                    </div>

                    <div className="d-flex justify-content-center gap-2 mt-3">
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          dispatch(addToCart(item));
                          dispatch(removeFromWishlist(item.id));
                        }}
                        title="Add to Cart"
                      >
                        🛒 Add to Cart
                      </button>

                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => dispatch(removeFromWishlist(item.id))}
                        title="Remove from Wishlist"
                      >
                        🗑️ Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Back to Home / Continue Shopping */}
          <div className="text-center mt-4">
            <Link to="/products" className="btn btn-outline-primary">
              Continue Shopping
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Wishlist;