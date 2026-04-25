import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, deleteProduct, updateProduct } from "../features/products/productSlice";
import { LayoutDashboard, PlusCircle, Pencil, Trash2, XCircle, Image as ImageIcon, Tag, DollarSign, Search, Package } from "lucide-react";

function Admin() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  const [searchTerm, setSearchTerm] = useState("");
  const [product, setProduct] = useState({ id: null, name: "", price: "", image: "" });
  const [editing, setEditing] = useState(false);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      dispatch(updateProduct(product));
    } else {
      dispatch(addProduct({ ...product, id: Date.now() }));
    }
    resetForm();
  };

  const handleEdit = (p) => {
    setProduct({ ...p });
    setEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditing(false);
    setProduct({ id: null, name: "", price: "", image: "" });
  };

  return (
    <div className="admin-page-wrapper">
      <div className="container pb-5 animate-fade-in">
        
        {/* --- HEADER --- */}
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div className="d-flex align-items-center gap-3">
            <div className="logo-icon">
              <LayoutDashboard size={22} strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="brand-text m-0 text-white">Inventory Console</h2>
              <p className="small text-info opacity-75 m-0 uppercase-spaced">Manage Storefront Assets</p>
            </div>
          </div>

          <div className="search-container d-none d-md-block">
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search products..." 
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search size={18} className="search-icon-inside" />
          </div>
        </div>

        {/* --- ADD/EDIT FORM --- */}
        <div className={`glass-panel p-4 mb-5 ${editing ? 'border-editing' : ''}`}>
          <div className="d-flex align-items-center gap-2 mb-4">
            <PlusCircle size={20} className={editing ? "text-warning" : "text-info"} />
            <h5 className="m-0 fw-bold text-white">
              {editing ? "Update Product Details" : "Add New Product"}
            </h5>
          </div>
          <form onSubmit={handleSubmit}>
  <div className="row g-3">
    {/* Product Name */}
    <div className="col-md-4">
      <label 
        className="filter-label-modern" 
        style={{ color: "black", fontWeight: "bold", display: "flex", alignItems: "center", gap: "5px" }}
      >
        <Tag size={14} /> Product Name
      </label>
      <input
        className="form-control modern-input"
        value={product.name}
        onChange={(e) => setProduct({ ...product, name: e.target.value })}
        required
      />
    </div>

    {/* Price */}
    <div className="col-md-3">
      <label 
        className="filter-label-modern" 
        style={{ color: "black", fontWeight: "bold", display: "flex", alignItems: "center", gap: "5px" }}
      >
        <DollarSign size={14} /> Price (INR)
      </label>
      <input
        className="form-control modern-input"
        type="number"
        value={product.price}
        onChange={(e) => setProduct({ ...product, price: e.target.value })}
        required
      />
    </div>

    {/* Image URL */}
    <div className="col-md-5">
      <label 
        className="filter-label-modern" 
        style={{ color: "black", fontWeight: "bold", display: "flex", alignItems: "center", gap: "5px" }}
      >
        <ImageIcon size={14} /> Image URL
      </label>
      <div className="d-flex gap-2">
        <input
          className="form-control modern-input"
          value={product.image}
          onChange={(e) => setProduct({ ...product, image: e.target.value })}
          required
        />
        <button 
          type="submit" 
          className={`btn ${editing ? 'btn-warning' : 'btn-primary'} fw-bold px-4`}
        >
          {editing ? "SAVE" : "ADD"}
        </button>
        {editing && (
          <button 
            type="button" 
            className="btn btn-outline-dark" 
            onClick={resetForm}
          >
            <XCircle size={20} />
          </button>
        )}
      </div>
    </div>
  </div>
</form>

        </div>

        {/* --- PRODUCT TABLE --- */}
        <div className="glass-panel overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 text-white">
              <thead>
                <tr>
                  <th className="px-4 py-3 opacity-50 small">PREVIEW</th>
                  <th className="py-3 opacity-50 small">PRODUCT DETAILS</th>
                  <th className="py-3 opacity-50 small text-center">PRICE</th>
                  <th className="py-3 opacity-50 small text-end px-4">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="admin-table-row">
                    <td className="px-4">
                      <div className="product-img-frame">
                        <img src={p.image} alt="" />
                      </div>
                    </td>
                    <td>
                      <div className="fw-bold">{p.name}</div>
                      <div className="small text-info opacity-50">SKU-{p.id.toString().slice(-5)}</div>
                    </td>
                    <td className="text-center">
                      <span className="price-badge">₹{p.price}</span>
                    </td>
                    <td className="text-end px-4">
                      <button className="action-btn edit-btn" onClick={() => handleEdit(p)}>
                        <Pencil size={16} />
                      </button>
                      <button className="action-btn delete-btn" onClick={() => dispatch(deleteProduct(p.id))}>
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;