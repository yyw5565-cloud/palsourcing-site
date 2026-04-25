"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

interface FormData {
  title: string;
  category: string;
  spec: string;
  supplier: string;
  marketPrice: string;
  palPrice: string;
  moq: string;
  badge: string;
  stock: number;
  enabled: boolean;
  industries: string;
  tags: string;
  image: string;
  bg: string;
}

const CATEGORIES = [
  { id: "electronics", label: "Electronics" },
  { id: "hardware", label: "Hardware & Tools" },
  { id: "machinery", label: "Used Machinery" },
  { id: "packaging", label: "Packaging" },
  { id: "chemical", label: "Chemicals" },
  { id: "textile", label: "Textiles" },
  { id: "collectibles", label: "Collectibles" },
];

const BG_OPTIONS = [
  "from-blue-600 to-indigo-700",
  "from-slate-600 to-slate-800",
  "from-amber-600 to-orange-700",
  "from-amber-700 to-yellow-800",
  "from-green-600 to-emerald-700",
  "from-red-600 to-rose-700",
  "from-purple-600 to-fuchsia-700",
  "from-cyan-600 to-blue-700",
  "from-teal-500 to-cyan-600",
  "from-gray-600 to-zinc-800",
];

export default function ProductForm() {
  const router = useRouter();
  const params = useParams();
  const isEdit = !!params?.id;

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormData>({
    title: "",
    category: "electronics",
    spec: "",
    supplier: "",
    marketPrice: "",
    palPrice: "",
    moq: "1 pcs",
    badge: "Hot",
    stock: 0,
    enabled: true,
    industries: "",
    tags: "",
    image: "📦",
    bg: "from-blue-600 to-indigo-700",
  });

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      fetch(`/api/products/${params.id}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.product) {
            const p = data.product;
            setForm({
              title: p.title,
              category: p.category,
              spec: p.spec,
              supplier: p.supplier,
              marketPrice: p.marketPrice,
              palPrice: p.palPrice,
              moq: p.moq,
              badge: p.badge,
              stock: p.stock,
              enabled: p.enabled,
              industries: (p.industries || []).join(", "),
              tags: (p.tags || []).join(", "),
              image: p.image || "📦",
              bg: p.bg,
            });
          }
        })
        .finally(() => setLoading(false));
    }
  }, [isEdit, params?.id]);

  const update = (key: keyof FormData, value: any) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const body = {
      title: form.title,
      category: form.category,
      spec: form.spec,
      supplier: form.supplier,
      marketPrice: form.marketPrice,
      palPrice: form.palPrice,
      moq: form.moq,
      badge: form.badge,
      stock: Number(form.stock),
      enabled: form.enabled,
      industries: form.industries.split(/[,，\s]+/).filter(Boolean),
      tags: form.tags.split(/[,，\s]+/).filter(Boolean),
      image: form.image,
      bg: form.bg,
      discount: form.palPrice ? `-${Math.round((1 - parseFloat(form.palPrice.replace(/[$,]/g, "")) / parseFloat(form.marketPrice.replace(/[$,]/g, ""))) * 100)}%` : "",
    };

    try {
      const url = isEdit ? `/api/products/${params.id}` : "/api/products";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (res.ok) router.push("/admin/products");
      else alert("Save failed. Please try again.");
    } catch {
      alert("Network error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-surface-400 text-center py-20">Loading...</div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-surface-900 mb-6">
        {isEdit ? "Edit Product" : "Add New Product"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-surface-700 mb-1">Product Name *</label>
          <input type="text" required value={form.title} onChange={(e) => update("title", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
        </div>

        {/* Category + Badge */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Category</label>
            <select value={form.category} onChange={(e) => update("category", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 outline-none">
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Badge</label>
            <input type="text" value={form.badge} onChange={(e) => update("badge", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
          </div>
        </div>

        {/* Spec */}
        <div>
          <label className="block text-sm font-medium text-surface-700 mb-1">Specification</label>
          <input type="text" value={form.spec} onChange={(e) => update("spec", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
        </div>

        {/* Supplier */}
        <div>
          <label className="block text-sm font-medium text-surface-700 mb-1">Supplier</label>
          <input type="text" value={form.supplier} onChange={(e) => update("supplier", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
        </div>

        {/* Prices */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Market Price *</label>
            <input type="text" required value={form.marketPrice} onChange={(e) => update("marketPrice", e.target.value)}
              placeholder="$18.50"
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">PalBase Price *</label>
            <input type="text" required value={form.palPrice} onChange={(e) => update("palPrice", e.target.value)}
              placeholder="$12.80"
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
          </div>
        </div>

        {/* MOQ + Stock */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">MOQ</label>
            <input type="text" value={form.moq} onChange={(e) => update("moq", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Stock</label>
            <input type="number" value={form.stock} onChange={(e) => update("stock", Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
          </div>
        </div>

        {/* Industries + Tags */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Target Industries (comma-separated)</label>
            <input type="text" value={form.industries} onChange={(e) => update("industries", e.target.value)}
              placeholder="electronics, hardware"
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Search Tags</label>
            <input type="text" value={form.tags} onChange={(e) => update("tags", e.target.value)}
              placeholder="chip, MOSFET, semiconductor"
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
          </div>
        </div>

        {/* Image emoji + bg */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Icon Emoji</label>
            <input type="text" value={form.image} onChange={(e) => update("image", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Background</label>
            <select value={form.bg} onChange={(e) => update("bg", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 outline-none">
              {BG_OPTIONS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Enabled */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={form.enabled} onChange={(e) => update("enabled", e.target.checked)}
            className="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" />
          <span className="text-sm text-surface-700">Published (visible on front-end)</span>
        </label>

        {/* Submit */}
        <div className="flex gap-3 pt-4">
          <button type="submit" disabled={saving}
            className={`bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-3 rounded-xl transition-all ${saving ? "opacity-50 cursor-not-allowed" : ""}`}>
            {saving ? "Saving..." : isEdit ? "Save Changes" : "Add Product"}
          </button>
          <button type="button" onClick={() => router.push("/admin/products")}
            className="bg-white border border-surface-200 text-surface-700 font-semibold px-8 py-3 rounded-xl hover:bg-surface-50 transition-all">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
