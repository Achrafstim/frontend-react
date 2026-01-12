import React from "react";
import { formatPrice } from "../../utils/formatPrice";

export default function CartSummary({ total, onClear }) {
  return (
    <div className="card" style={{ padding: 16 }}>
      <div className="row">
        <div style={{ fontWeight: 900 }}>Summary</div>
        <span className="badge">Secure</span>
      </div>

      <div className="hr" />

      <div className="row">
        <div className="muted">Total</div>
        <div style={{ fontWeight: 900 }}>{formatPrice(total)} MAD</div>
      </div>

      <div className="hr" />

      <button className="btn btn-danger" onClick={onClear}>Clear Cart</button>
    </div>
  );
}
