import React from "react";
import { formatPrice } from "../../utils/formatPrice";

export default function CartItem({ item, onRemove, onQty }) {
  const id = item.product._id || item.product.id;

  return (
    <div className="card" style={{ padding: 12 }}>
      <div className="row">
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <img
            src={item.product.image}
            alt={item.product.name}
            style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 14, border: "1px solid var(--border)" }}
          />
          <div>
            <div style={{ fontWeight: 900 }}>{item.product.name}</div>
            <div className="muted">{formatPrice(item.product.price)} MAD</div>
          </div>
        </div>

        <span className="badge">⭐⭐⭐⭐⭐</span>
      </div>

      <div className="row" style={{ marginTop: 10 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button className="btn" onClick={() => onQty(id, item.qty - 1)}>-</button>
          <span className="badge">{item.qty}</span>
          <button className="btn" onClick={() => onQty(id, item.qty + 1)}>+</button>
        </div>

        <button className="btn btn-danger" onClick={() => onRemove(id)}>Remove</button>
      </div>
    </div>
  );
}
