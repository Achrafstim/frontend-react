import React, { useMemo, useState } from "react";
import { useProducts } from "../../context/ProductsContext";
import { validateProductForm } from "../../utils/validators";

function Stars() {
  return <span className="badge">⭐⭐⭐⭐⭐</span>;
}

export default function Warehouse() {
  const { items, loading, error, updateProduct, deleteProduct } = useProducts();

  const [selectedId, setSelectedId] = useState(null);
  const selected = useMemo(() => items.find((x) => (x._id || x.id) === selectedId) || null, [items, selectedId]);

  const [edit, setEdit] = useState({ field: "", value: "" });
  const [msg, setMsg] = useState("");
  const [saving, setSaving] = useState(false);

  // auto select first
  React.useEffect(() => {
    if (!selectedId && items.length) setSelectedId(items[0]._id || items[0].id);
  }, [items, selectedId]);

  function startEdit(field) {
    if (!selected) return;
    setMsg("");
    setEdit({ field, value: selected[field] ?? "" });
  }

  function cancelEdit() {
    setEdit({ field: "", value: "" });
  }

  async function save() {
    if (!selected || !edit.field) return;

    const next = { ...selected, [edit.field]: edit.value };
    // ensure price number
    if (edit.field === "price") next.price = Number(edit.value);

    const errors = validateProductForm({
      name: next.name,
      price: next.price,
      image: next.image,
      description: next.description
    });

    if (Object.keys(errors).length > 0) {
      setMsg("❌ كاين خطأ فالمعطيات، راجع الفورم");
      return;
    }

    try {
      setSaving(true);
      setMsg("");
      const id = selected._id || selected.id;

      // send only updated field
      const payload = {};
      payload[edit.field] = edit.field === "price" ? Number(edit.value) : String(edit.value).trim();

      await updateProduct(id, payload);
      setMsg("✅ تم حفظ التغييرات");
      cancelEdit();
    } catch (e) {
      setMsg(`❌ ${e.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!selected) return;
    const ok = window.confirm("واش متأكد باغي تحيد هاد المنتج نهائياً؟");
    if (!ok) return;

    try {
      setMsg("");
      await deleteProduct(selected._id || selected.id);
      setMsg("✅ تم حذف المنتج");
      setSelectedId(null);
      cancelEdit();
    } catch (e) {
      setMsg(`❌ ${e.message}`);
    }
  }

  return (
    <div className="grid" style={{ gridTemplateColumns: "280px 1fr 320px", gap: 16 }}>
      {/* Left list */}
      <div className="card" style={{ padding: 12 }}>
        <div className="row">
          <div style={{ fontWeight: 950 }}>Products</div>
          <Stars />
        </div>

        <div className="hr" />

        {loading && <div className="muted">Loading...</div>}
        {error && <div style={{ color: "#ff8080" }}>{error}</div>}

        <div className="grid" style={{ gap: 10 }}>
          {items.map((p) => {
            const id = p._id || p.id;
            const active = id === selectedId;
            return (
              <button
                key={id}
                className="btn"
                onClick={() => setSelectedId(id)}
                style={{
                  textAlign: "left",
                  background: active ? "rgba(124,92,255,0.14)" : "rgba(255,255,255,0.04)",
                  borderColor: active ? "rgba(124,92,255,0.45)" : "var(--border)"
                }}
              >
                <div style={{ fontWeight: 900 }}>{p.name}</div>
                <div className="muted">{p.price} MAD</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Middle details + edit */}
      <div className="card" style={{ padding: 16 }}>
        <div className="row">
          <div style={{ fontWeight: 950, fontSize: 18 }}>Warehouse</div>
          <Stars />
        </div>

        <div className="hr" />

        {!selected ? (
          <div className="muted">اختار منتج من اليسار</div>
        ) : (
          <>
            {/* Name */}
            <div className="card" style={{ padding: 12, background: "var(--panel2)" }}>
              <div className="row">
                <div>
                  <div className="muted">Name</div>
                  <div style={{ fontWeight: 950 }}>{selected.name}</div>
                </div>
                <button className="btn" onClick={() => startEdit("name")}>Edit</button>
              </div>
            </div>

            {/* Price */}
            <div className="card" style={{ padding: 12, background: "var(--panel2)", marginTop: 12 }}>
              <div className="row">
                <div>
                  <div className="muted">Price</div>
                  <div style={{ fontWeight: 950 }}>{selected.price} MAD</div>
                </div>
                <button className="btn" onClick={() => startEdit("price")}>Edit</button>
              </div>
            </div>

            {/* Rating */}
            <div className="card" style={{ padding: 12, background: "var(--panel2)", marginTop: 12 }}>
              <div className="row">
                <div className="muted">Rating</div>
                <Stars />
              </div>
            </div>

            {/* Description */}
            <div className="card" style={{ padding: 12, background: "var(--panel2)", marginTop: 12 }}>
              <div className="row">
                <div>
                  <div className="muted">Description</div>
                  <div style={{ marginTop: 6 }}>{selected.description || "—"}</div>
                </div>
                <button className="btn" onClick={() => startEdit("description")}>Edit</button>
              </div>
            </div>

            {/* Image edit */}
            <div className="card" style={{ padding: 12, background: "var(--panel2)", marginTop: 12 }}>
              <div className="row">
                <div className="muted">Image URL</div>
                <button className="btn" onClick={() => startEdit("image")}>Edit</button>
              </div>
              <div className="muted" style={{ marginTop: 8, wordBreak: "break-word" }}>{selected.image}</div>
            </div>

            {/* Edit panel */}
            {edit.field && (
              <>
                <div className="hr" />
                <div className="card" style={{ padding: 12, background: "rgba(124,92,255,0.10)" }}>
                  <div className="row">
                    <div style={{ fontWeight: 900 }}>Editing: {edit.field}</div>
                    <button className="btn" onClick={cancelEdit}>Cancel</button>
                  </div>

                  <div style={{ marginTop: 10 }}>
                    {edit.field === "description" ? (
                      <textarea
                        className="textarea"
                        value={edit.value}
                        onChange={(e) => setEdit((p) => ({ ...p, value: e.target.value }))}
                      />
                    ) : (
                      <input
                        className="input"
                        type={edit.field === "price" ? "number" : "text"}
                        min={edit.field === "price" ? 1 : undefined}
                        step={edit.field === "price" ? 1 : undefined}
                        value={edit.value}
                        onChange={(e) => setEdit((p) => ({ ...p, value: e.target.value }))}
                      />
                    )}
                  </div>

                  <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
                    <button className="btn btn-primary" onClick={save} disabled={saving}>
                      {saving ? "Saving..." : "Save"}
                    </button>
                    <button className="btn btn-danger" onClick={remove}>Delete</button>
                  </div>
                </div>
              </>
            )}

            {msg && <div style={{ marginTop: 12 }} className="badge">{msg}</div>}
          </>
        )}
      </div>

      {/* Right Image */}
      <div className="card" style={{ padding: 12 }}>
        <div className="row">
          <div style={{ fontWeight: 950 }}>Preview</div>
          <Stars />
        </div>

        <div className="hr" />

        {selected?.image ? (
          <img
            src={selected.image}
            alt={selected.name}
            style={{ width: "100%", height: 320, objectFit: "cover", borderRadius: 14, border: "1px solid var(--border)" }}
          />
        ) : (
          <div className="card" style={{ padding: 16, background: "rgba(255,255,255,0.04)" }}>
            <div className="muted">No image</div>
          </div>
        )}
      </div>
    </div>
  );
}
