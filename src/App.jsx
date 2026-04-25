import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "./features/cart/cartSlice";

import "./style.css";

import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import CategoryPage from "./pages/CategoryPage";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Thankyou from "./pages/Thankyou";
import Admin from "./pages/Admin";
import EditProduct from "./pages/EditProduct";
import Footer from "./components/Footer";

function App() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (storedUser) {
      dispatch(setUser(storedUser.email));
    }
  }, [dispatch]);

  const isAdmin = user?.role === "admin";

  return (
    <Router>
      <Navbar /> {/* ✅ Added Navbar */}

      <Routes>
        <Route path="/" element={<Navigate to="/products" />} />
        

        <Route path="/products" element={<Products />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/thanks" element={<Thankyou />} />

        <Route
          path="/admin"
          element={isAdmin ? <Admin /> : <Navigate to="/products" />}
        />

        <Route
          path="/edit-product/:id"
          element={isAdmin ? <EditProduct /> : <Navigate to="/products" />}
        />

        <Route path="*" element={<Products />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;