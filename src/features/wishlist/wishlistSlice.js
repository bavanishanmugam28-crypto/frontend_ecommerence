import { createSlice } from "@reduxjs/toolkit";

// Safe loader
const getWishlistFromStorage = (email) => {
  if (!email) return [];

  try {
    return JSON.parse(localStorage.getItem(`wishlist_${email}`)) || [];
  } catch {
    return [];
  }
};

// Load logged-in user
const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

const initialState = {
  wishlist: storedUser ? getWishlistFromStorage(storedUser.email) : [],
  userEmail: storedUser?.email || null,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.userEmail = action.payload;
      state.wishlist = getWishlistFromStorage(action.payload);
    },

    addToWishlist: (state, action) => {
      const exists = state.wishlist.find((p) => p.id === action.payload.id);

      if (!exists) {
        state.wishlist.push(action.payload);
      }

      if (state.userEmail) {
        localStorage.setItem(
          `wishlist_${state.userEmail}`,
          JSON.stringify(state.wishlist)
        );
      }
    },

    removeFromWishlist: (state, action) => {
      state.wishlist = state.wishlist.filter(
        (p) => p.id !== action.payload
      );

      if (state.userEmail) {
        localStorage.setItem(
          `wishlist_${state.userEmail}`,
          JSON.stringify(state.wishlist)
        );
      }
    },

    clearWishlist: (state) => {
      state.wishlist = [];

      if (state.userEmail) {
        localStorage.setItem(
          `wishlist_${state.userEmail}`,
          JSON.stringify([])
        );
      }
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  setUser,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;