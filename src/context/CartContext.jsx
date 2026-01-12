import React, { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // {product, qty}

  const addToCart = (product, qty = 1) => {
    setItems((prev) => {
      const id = product._id || product.id;
      const found = prev.find((x) => (x.product._id || x.product.id) === id);
      if (found) {
        return prev.map((x) =>
          (x.product._id || x.product.id) === id ? { ...x, qty: x.qty + qty } : x
        );
      }
      return [...prev, { product, qty }];
    });
  };

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((x) => (x.product._id || x.product.id) !== id));
  };

  const setQty = (id, qty) => {
    setItems((prev) =>
      prev.map((x) =>
        (x.product._id || x.product.id) === id ? { ...x, qty: Math.max(1, qty) } : x
      )
    );
  };

  const clearCart = () => setItems([]);

  const count = items.reduce((acc, x) => acc + x.qty, 0);
  const total = items.reduce((acc, x) => acc + (Number(x.product.price) || 0) * x.qty, 0);

  const value = useMemo(
    () => ({ items, addToCart, removeFromCart, setQty, clearCart, count, total }),
    [items, count, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
