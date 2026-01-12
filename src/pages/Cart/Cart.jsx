import React from "react";
import { useCart } from "../../context/CartContext";
import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";

export default function Cart() {
  const { items, removeFromCart, setQty, total, clearCart } = useCart();

  return (
    <div className="grid" style={{ gridTemplateColumns: "1.6fr 1fr", gap: 16 }}>
      <div className="grid" style={{ gap: 12 }}>
        <div className="card" style={{ padding: 16 }}>
          <div className="row">
            <div style={{ fontWeight: 950, fontSize: 18 }}>Your Bag</div>
            <span className="badge">⭐⭐⭐⭐⭐</span>
          </div>
          <p className="muted" style={{ marginTop: 8 }}>
            هنا كتلقى المنتجات اللي اخترتي + تعديل الكمية.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="card" style={{ padding: 16 }}>Cart فارغة</div>
        ) : (
          items.map((it) => (
            <CartItem key={it.product._id || it.product.id} item={it} onRemove={removeFromCart} onQty={setQty} />
          ))
        )}
      </div>

      <CartSummary total={total} onClear={clearCart} />
    </div>
  );
}
