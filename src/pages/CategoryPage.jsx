import React, { useEffect, useMemo, useRef } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";

function CategoryPage() {
  const { category } = useParams();
  
  // 1. Create the reference (must be imported at the top!)
  const pageRef = useRef(null); 

  // Redux Selectors
  const products = useSelector((state) => state.products.products);
  const { search } = useSelector((state) => state.products);
  const { minPrice, maxPrice } = useSelector((state) => state.filters);

  // Optimized & Crash-Proof Filtering
  const filteredProducts = useMemo(() => {
    if (!products || products.length === 0) return []; 

    return products.filter((product) => {
      const productName = product?.name?.toLowerCase() || "";
      const searchTerm = (search || "").toLowerCase();
      const productCategory = product?.category || "";
      
      return (
        productCategory === category &&
        productName.includes(searchTerm) &&
        product.price >= (minPrice || 0) &&
        product.price <= (maxPrice || Infinity)
      );
    });
  }, [products, category, search, minPrice, maxPrice]);

  // 2. Scroll Behavior using the reference
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }, [category]);

  return (
    // 3. Attach the reference to this specific container
    <div ref={pageRef} className="container mt-4">
      
      <h2 className="mb-4 text-capitalize">{category} Products</h2>

      <div className="row">
        
        {/* ⭐ Filters Sidebar */}
        <div className="col-md-3">
          <FilterSidebar />
        </div>

        {/* ⭐ Products Grid */}
        <div className="col-md-9">
          <div className="row">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <h4 className="text-center mt-5">No products found in this category</h4>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}

export default CategoryPage;