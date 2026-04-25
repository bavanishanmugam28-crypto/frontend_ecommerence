// src/components/Filters.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setCategory, setSearch, setPrice } from "../features/products/productSlice";

function Filters() {
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");
  const [price, setPriceValue] = useState(5000); // Max price default

  const handleCategory = (category) => {
    dispatch(setCategory(category));
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    dispatch(setSearch(value));
  };

  const handlePrice = (e) => {
    const value = Number(e.target.value);
    setPriceValue(value);
    dispatch(setPrice(value));
  };

  return (
    <div className="p-3 mb-3 border rounded">
      <h5>Search</h5>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search products..."
        value={searchTerm}
        onChange={handleSearch}
      />

      <h5>Category</h5>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {["all","women","men","electronics","home","footwear","baby","grocery","medicine","fancy","stationary"].map((cat) => (
          <button
            key={cat}
            className="btn btn-outline-primary btn-sm"
            onClick={() => handleCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <h5>Max Price: ₹{price}</h5>
      <input
        type="range"
        min="0"
        max="5000"
        value={price}
        onChange={handlePrice}
        className="form-range"
      />
    </div>
  );
}

export default Filters;