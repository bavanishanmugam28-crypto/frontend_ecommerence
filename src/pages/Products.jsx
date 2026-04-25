import React from "react";
import { useSelector, useDispatch } from "react-redux";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import ProductSlider from "../components/ProductSlider";
import FilterSidebar from "../components/FilterSidebar";
import { setPage } from "../features/products/productSlice";

function Products() {

  const dispatch = useDispatch();

  const { products, search, page } = useSelector((state) => state.products);
  const { user } = useSelector((state) => state.auth);
  const { category, minPrice } = useSelector((state) => state.filters);

  // ⭐ Filter Logic
  const filteredProducts = products.filter((product) => {
    return (
      product.name.toLowerCase().includes((search || "").toLowerCase()) &&
      (category === "all" || product.category === category) &&
      product.price >= minPrice
    );
  });

  // ⭐ Pagination
  const productsPerPage = 8;
  const start = (page - 1) * productsPerPage;
  const end = start + productsPerPage;

  const currentProducts = filteredProducts.slice(start, end);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div className="container mt-4">

      {/* ⭐ Slider */}
      <ProductSlider />

      <h2 className="mb-4">All Products</h2>

      {user?.role === "guest" && (
        <div className="alert alert-warning text-center">
          You are browsing as Guest. Login to purchase products.
        </div>
      )}

      <div className="row">

        {/* ⭐ Filter Sidebar */}
        <div className="col-md-3">
          <FilterSidebar />
        </div>

        {/* ⭐ Products Section */}
        <div className="col-md-9">

          <div className="row">

            {currentProducts.length > 0 ? (
              currentProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <h4 className="text-center mt-5">No products found</h4>
            )}

          </div>

          {/* ⭐ Pagination */}
          {totalPages > 1 && (
            <Pagination
              totalPages={totalPages}
              currentPage={page}
              setPage={(p) => dispatch(setPage(p))}
            />
          )}

        </div>

      </div>

    </div>
  );
}

export default Products;