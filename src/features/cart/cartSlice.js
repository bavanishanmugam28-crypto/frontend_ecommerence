import { createSlice } from "@reduxjs/toolkit";

// Safe cart loader
const getCartFromStorage = (email) => {
  if (!email) return [];

  try {
    return JSON.parse(localStorage.getItem(`cart_${email}`)) || [];
  } catch {

    return [];
  }
};

// Load logged in user
const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

const initialState = {
  cart: storedUser ? getCartFromStorage(storedUser.email) : [],
  userEmail: storedUser?.email || null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.userEmail = action.payload;
      state.cart = getCartFromStorage(action.payload);
    },

    addToCart: (state, action) => {
      const item = state.cart.find((p) => p.id === action.payload.id);

      if (item) {
        item.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }

      if (state.userEmail) {
        localStorage.setItem(
          `cart_${state.userEmail}`,
          JSON.stringify(state.cart)
        );
      }
    },

    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);

      if (state.userEmail) {
        localStorage.setItem(
          `cart_${state.userEmail}`,
          JSON.stringify(state.cart)
        );
      }
    },

    clearCart: (state) => {
      state.cart = [];

      if (state.userEmail) {
        localStorage.setItem(`cart_${state.userEmail}`, JSON.stringify([]));
      }
    },
  },
});

export const { addToCart, removeFromCart, clearCart, setUser } =
  cartSlice.actions;

export default cartSlice.reducer;