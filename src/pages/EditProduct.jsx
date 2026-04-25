import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct } from "../features/products/productSlice";

function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    state.products.products.find((p) => p.id === Number(id))
  );

  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(product.price);
  const [image, setImage] = useState(product.image);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      updateProduct({
        id: product.id,
        name,
        price,
        image,
        category: product.category
      })
    );

    navigate("/products");
  };

  return (
    <div className="container mt-4">

      <h3>Edit Product</h3>

      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>

        <input
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          className="form-control mb-3"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button className="btn btn-primary">
          Update Product
        </button>

      </form>

    </div>
  );
}

export default EditProduct;