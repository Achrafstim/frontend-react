import React, { useMemo, useState } from "react";
import { useProducts } from "../../context/ProductsContext";
import ProductCard from "../../components/product/ProductCard";
import ProductSearchBar from "../../components/product/ProductSearchBar";

export default function Products() {
  const { items, loading, error } = useProducts();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return items;
    return items.filter((p) => (p.name || "").toLowerCase().includes(query));
  }, [items, q]);

  return (
    <div className="grid" style={{ gap: 16 }}>
      <ProductSearchBar value={q} onChange={setQ} />

      {loading && <div className="card" style={{ padding: 16 }}>Loading...</div>}
      {error && <div className="card" style={{ padding: 16, color: "#ff8080" }}>{error}</div>}

      <div className="grid products-grid">
        {filtered.map((p) => (
          <ProductCard key={p._id || p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
