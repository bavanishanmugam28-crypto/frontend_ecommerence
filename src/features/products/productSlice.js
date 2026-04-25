import { createSlice } from "@reduxjs/toolkit";
import productsData from "../../data/productsData";

// ⭐ Load saved products from localStorage
const savedProducts = JSON.parse(localStorage.getItem("products"));

const initialState = {
  // Use savedProducts if available, otherwise use the fresh data from productsData.js
  products: savedProducts || productsData,
  search: "",
  category: "all",
  page: 1,
  perPage: 6
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // 🔍 Search products
    setSearch: (state, action) => {
      state.search = action.payload;
      state.page = 1;
    },

    // 📂 Filter category
    setCategory: (state, action) => {
      state.category = action.payload;
      state.page = 1;
    },

    // 📄 Pagination
    setPage: (state, action) => {
      state.page = action.payload;
    },

    // 🔄 Reset to File Data (Use this when you update productsData.js)
    resetToDefault: (state) => {
      state.products = productsData;
      localStorage.setItem("products", JSON.stringify(productsData));
    },

    // ➕ Add Product
    addProduct: (state, action) => {
      const newProduct = {
        id: Date.now(),
        name: action.payload.name,
        price: Number(action.payload.price),
        image: action.payload.image,
        category: action.payload.category,
        description: action.payload.description || "No description provided.",
        rating: { 
          rate: action.payload.rate || 0, 
          count: action.payload.count || 0 
        }
      };

      state.products.push(newProduct);
      localStorage.setItem("products", JSON.stringify(state.products));
    },

    // ❌ Delete Product
    deleteProduct: (state, action) => {
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );
      localStorage.setItem("products", JSON.stringify(state.products));
    },

    // ✏️ Edit Product
    updateProduct: (state, action) => {
      const index = state.products.findIndex(
        (p) => p.id === Number(action.payload.id) // Using strict equality with Number conversion
      );

      if (index !== -1) {
        state.products[index] = {
          ...state.products[index],
          name: action.payload.name,
          price: Number(action.payload.price),
          image: action.payload.image,
          category: action.payload.category,
          description: action.payload.description,
        };
        localStorage.setItem("products", JSON.stringify(state.products));
      }
    }
  }
});

export const {
  setSearch,
  setCategory,
  setPage,
  resetToDefault, // Export the new reset action
  addProduct,
  deleteProduct,
  updateProduct
} = productSlice.actions;

export default productSlice.reducer;