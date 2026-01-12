import React from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import { useCart } from "../../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const id = product._id || product.id;

  return (
    <div className="card product-card">
      <Link to={`/products/${id}`} style={{ textDecoration: "none" }}>
        <img className="product-img" src={product.image} alt={product.name} />
      </Link>

      <div className="product-body">
        <div className="row">
          <div style={{ fontWeight: 800 }}>{product.name}</div>
          <span className="badge">⭐⭐⭐⭐⭐</span>
        </div>

        <div className="row">
          <div className="muted">{formatPrice(product.price)} MAD</div>

          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-primary" onClick={() => addToCart(product, 1)}>
              Add
            </button>

            <Link className="btn" to={`/products/${id}`} style={{ textDecoration: "none" }}>
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
