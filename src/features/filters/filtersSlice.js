import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  category: "all",
  minPrice: 0,
  maxPrice: 100000,
  search: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,

  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setMinPrice: (state, action) => {
      state.minPrice = action.payload;
    },

    setMaxPrice: (state, action) => {
      state.maxPrice = action.payload;
    },

    setSearch: (state, action) => {
      state.search = action.payload;
    },
  },
});

export const { setCategory, setMinPrice, setMaxPrice, setSearch } =
  filtersSlice.actions;

export default filtersSlice.reducer;