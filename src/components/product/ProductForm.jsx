import React, { useMemo, useState } from "react";
import { validateProductForm } from "../../utils/validators";

export default function ProductForm({ initialValues, onSubmit, submitText = "Save" }) {
  const [form, setForm] = useState(
    initialValues || { name: "", price: 1, image: "", description: "" }
  );
  const [touched, setTouched] = useState({});
  const [saving, setSaving] = useState(false);
  const errors = useMemo(() => validateProductForm(form), [form]);

  const canSubmit = Object.keys(errors).length === 0 && !saving;

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setTouched((prev) => ({ ...prev, [key]: true }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, price: true, image: true, description: true });

    const currentErrors = validateProductForm(form);
    if (Object.keys(currentErrors).length > 0) return;

    try {
      setSaving(true);
      // important: price number
      await onSubmit({
        name: form.name.trim(),
        price: Number(form.price),
        image: form.image.trim(),
        description: (form.description || "").trim()
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: 16 }}>
      <div className="row" style={{ marginBottom: 12 }}>
        <div style={{ fontWeight: 900, fontSize: 18 }}>Add / Edit Product</div>
        <span className="badge">★★★★★</span>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div>
          <label className="muted">Name</label>
          <input
            className="input"
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="Product name"
          />
          {touched.name && errors.name && <div style={{ color: "#ff8080", marginTop: 6 }}>{errors.name}</div>}
        </div>

        <div>
          <label className="muted">Price</label>
          <input
            className="input"
            type="number"
            min={1}
            step={1}
            value={form.price}
            onChange={(e) => setField("price", e.target.value)}
          />
          {touched.price && errors.price && <div style={{ color: "#ff8080", marginTop: 6 }}>{errors.price}</div>}
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <label className="muted">Image URL</label>
          <input
            className="input"
            value={form.image}
            onChange={(e) => setField("image", e.target.value)}
            placeholder="https://..."
          />
          {touched.image && errors.image && <div style={{ color: "#ff8080", marginTop: 6 }}>{errors.image}</div>}
        </div>

        <div style={{ gridColumn: "1 / -1" }}>
          <label className="muted">Description</label>
          <textarea
            className="textarea"
            value={form.description}
            onChange={(e) => setField("description", e.target.value)}
            placeholder="وصف..."
          />
          {touched.description && errors.description && (
            <div style={{ color: "#ff8080", marginTop: 6 }}>{errors.description}</div>
          )}
        </div>
      </div>

      <div className="hr" />

      <button className={`btn btn-primary`} type="submit" disabled={!canSubmit}>
        {saving ? "Saving..." : submitText}
      </button>
    </form>
  );
}
