import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ProductsAPI } from "../api/products.api";

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function refetch() {
    try {
      setLoading(true);
      setError("");
      const data = await ProductsAPI.list();
      const list = Array.isArray(data) ? data : data?.items || [];
      setItems(list);
    } catch (e) {
      setError(e.message || "وقع خطأ");
    } finally {
      setLoading(false);
    }
  }

  async function addProduct(payload) {
    await ProductsAPI.create(payload);
    await refetch();
  }

  async function updateProduct(id, payload) {
    await ProductsAPI.update(id, payload);
    await refetch();
  }

  async function deleteProduct(id) {
    await ProductsAPI.remove(id);
    await refetch();
  }

  useEffect(() => {
    refetch();
  }, []);

  const value = useMemo(
    () => ({
      items,
      loading,
      error,
      refetch,
      addProduct,
      updateProduct,
      deleteProduct
    }),
    [items, loading, error]
  );

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used inside ProductsProvider");
  return ctx;
}
