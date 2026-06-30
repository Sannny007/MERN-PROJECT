import { useState } from "react";

const categories = ["Electronics", "Fashion", "Home & Kitchen", "Beauty"];

export default function ProductForm({ initial, onSubmit, submitLabel = "Save Product" }) {
  const [form, setForm] = useState(
    initial || {
      title: "",
      description: "",
      price: "",
      mrp: "",
      category: "Electronics",
      brand: "Velora",
      stock: "",
      images: "",
      featured: false,
      discountPercent: "",
    }
  );
  const [saving, setSaving] = useState(false);

  const handleChange = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const imagesArr = form.images
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      ...form,
      price: Number(form.price),
      mrp: Number(form.mrp) || Number(form.price),
      stock: Number(form.stock),
      discountPercent: Number(form.discountPercent) || 0,
      images: imagesArr,
      image: imagesArr[0] || "",
    };

    try {
      await onSubmit(payload);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="card-surface space-y-5 p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Product Title" required>
          <input required value={form.title} onChange={(e) => handleChange("title", e.target.value)} className="input-field" />
        </Field>
        <Field label="Brand">
          <input value={form.brand} onChange={(e) => handleChange("brand", e.target.value)} className="input-field" />
        </Field>
        <Field label="Category" required>
          <select required value={form.category} onChange={(e) => handleChange("category", e.target.value)} className="input-field">
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Stock Quantity" required>
          <input required type="number" min="0" value={form.stock} onChange={(e) => handleChange("stock", e.target.value)} className="input-field" />
        </Field>
        <Field label="Price (₹)" required>
          <input required type="number" min="0" value={form.price} onChange={(e) => handleChange("price", e.target.value)} className="input-field" />
        </Field>
        <Field label="MRP (₹)">
          <input type="number" min="0" value={form.mrp} onChange={(e) => handleChange("mrp", e.target.value)} className="input-field" />
        </Field>
        <Field label="Discount %">
          <input type="number" min="0" max="90" value={form.discountPercent} onChange={(e) => handleChange("discountPercent", e.target.value)} className="input-field" />
        </Field>
        <Field label="Featured Product">
          <select value={form.featured ? "yes" : "no"} onChange={(e) => handleChange("featured", e.target.value === "yes")} className="input-field">
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </Field>
      </div>

      <Field label="Image URLs (comma separated)" required>
        <input
          required
          placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
          value={form.images}
          onChange={(e) => handleChange("images", e.target.value)}
          className="input-field"
        />
      </Field>

      <Field label="Description">
        <textarea rows={4} value={form.description} onChange={(e) => handleChange("description", e.target.value)} className="input-field" />
      </Field>

      <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-midnight-700">
        {label} {required && <span className="text-coral">*</span>}
      </label>
      {children}
    </div>
  );
}
