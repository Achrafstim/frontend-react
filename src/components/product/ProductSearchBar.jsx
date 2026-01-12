import React from "react";

export default function ProductSearchBar({ value, onChange }) {
  return (
    <div className="card" style={{ padding: 12 }}>
      <div className="row">
        <div style={{ fontWeight: 800 }}>Search</div>
        <span className="badge">Fast</span>
      </div>
      <div style={{ marginTop: 10 }}>
        <input
          className="input"
          placeholder="كتب اسم المنتج..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
