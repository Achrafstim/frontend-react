import React, { useState } from "react";
import ProductForm from "../../components/product/ProductForm";
import { useProducts } from "../../context/ProductsContext";

export default function AddProduct() {
  const { addProduct } = useProducts();
  const [msg, setMsg] = useState("");

  async function handleCreate(payload) {
    setMsg("");
    await addProduct(payload);
    setMsg("✅ تم إضافة المنتج بنجاح");
  }

  return (
    <div className="grid" style={{ gap: 16 }}>
      <ProductForm
        submitText="Create"
        onSubmit={handleCreate}
        initialValues={{ name: "", price: 1, image: "", description: "" }}
      />

      {msg && <div className="card" style={{ padding: 16 }}>{msg}</div>}
    </div>
  );
}
