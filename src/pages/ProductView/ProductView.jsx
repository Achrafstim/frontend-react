import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ProductsAPI } from "../../api/products.api";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/formatPrice";

export default function ProductView() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setErr("");
        const data = await ProductsAPI.getById(id);
        setItem(data);
      } catch (e) {
        setErr(e.message || "Error");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="card" style={{ padding: 16 }}>Loading...</div>;
  if (err) return <div className="card" style={{ padding: 16, color: "#ff8080" }}>{err}</div>;
  if (!item) return <div className="card" style={{ padding: 16 }}>Not found</div>;

  return (
    <div className="card" style={{ padding: 16 }}>
      <div className="row" style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Link className="btn" to="/products" style={{ textDecoration: "none" }}>
            ← Back
          </Link>
          <span className="badge">⭐⭐⭐⭐⭐</span>
        </div>

        <button className="btn btn-primary" onClick={() => addToCart(item, 1)}>
          Add to Cart
        </button>
      </div>

      {/* Layout like your image */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "110px 1fr 1.2fr",
          gap: 14,
          alignItems: "stretch"
        }}
      >
        {/* LEFT: Description (vertical) */}
        <div
          className="card"
          style={{
            padding: 12,
            background: "rgba(255,255,255,0.04)",
            borderRadius: 18,
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <div
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              fontWeight: 900,
              letterSpacing: 0.5
            }}
          >
            Description
          </div>
        </div>

        {/* MIDDLE: name / price / rating + description content */}
        <div className="grid" style={{ gap: 12 }}>
          <div className="card" style={{ padding: 14, background: "rgba(255,255,255,0.04)" }}>
            <div style={{ fontWeight: 950, fontSize: 20 }}>{item.name}</div>
            <div className="muted" style={{ marginTop: 6 }}>
              {formatPrice(item.price)} MAD
            </div>
          </div>

          <div className="card" style={{ padding: 14, background: "rgba(255,255,255,0.04)" }}>
            <div style={{ fontWeight: 900 }}>تقييم المنتج</div>
            <div style={{ marginTop: 8 }}>
              <span className="badge">★★★★★</span>
            </div>
          </div>

          <div className="card" style={{ padding: 14, background: "rgba(255,255,255,0.04)" }}>
            <div style={{ fontWeight: 900, marginBottom: 8 }}>الوصف</div>
            <div className="muted" style={{ lineHeight: 1.8 }}>
              {item.description || "—"}
            </div>
          </div>
        </div>

        {/* RIGHT: Image big */}
        <div
          className="card"
          style={{
            padding: 12,
            overflow: "hidden",
            background: "rgba(255,255,255,0.04)",
            borderRadius: 18
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{
              width: "100%",
              height: "100%",
              minHeight: 420,
              objectFit: "cover",
              borderRadius: 14,
              border: "1px solid var(--border)"
            }}
          />
        </div>
      </div>
    </div>
  );
}
