"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Product {
  id: number;
  title: string;
  category: string;
  supplier: string;
  palPrice: string;
  stock: number;
  enabled: boolean;
  badge: string;
}

const CATEGORY_LABEL: Record<string, string> = {
  electronics: "Electronics",
  hardware: "Hardware & Tools",
  machinery: "Used Machinery",
  packaging: "Packaging",
  chemical: "Chemicals",
  textile: "Textiles",
  collectibles: "Collectibles",
};

export default function AdminProducts() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const load = () => {
    setLoading(true);
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Delete "${title}"?`)) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    load();
  };

  const handleToggle = async (id: number, enabled: boolean) => {
    await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled: !enabled }),
    });
    load();
  };

  const filtered = products.filter(
    (p) =>
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.supplier.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-surface-900">Product Management</h1>
        <Link
          href="/admin/products/new"
          className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2"
        >
          <span>➕</span> Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by product name or supplier..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm px-4 py-2 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-sm"
        />
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-surface-400 text-center py-20">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-surface-400 text-center py-20">
          {search ? "No matching products" : "No products yet. Click the button above to add one."}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-surface-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface-50 border-b border-surface-200">
                <th className="text-left px-4 py-3 font-semibold text-surface-600">ID</th>
                <th className="text-left px-4 py-3 font-semibold text-surface-600">Product Name</th>
                <th className="text-left px-4 py-3 font-semibold text-surface-600">Category</th>
                <th className="text-left px-4 py-3 font-semibold text-surface-600">Supplier</th>
                <th className="text-right px-4 py-3 font-semibold text-surface-600">Price</th>
                <th className="text-right px-4 py-3 font-semibold text-surface-600">Stock</th>
                <th className="text-center px-4 py-3 font-semibold text-surface-600">Status</th>
                <th className="text-right px-4 py-3 font-semibold text-surface-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-surface-100 hover:bg-surface-50 transition-colors">
                  <td className="px-4 py-3 text-surface-400 font-mono text-xs">#{p.id}</td>
                  <td className="px-4 py-3 font-medium text-surface-800 max-w-[200px] truncate">
                    {p.title}
                    {p.badge && (
                      <span className="ml-2 text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">
                        {p.badge}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-surface-500 text-xs">
                    {CATEGORY_LABEL[p.category] || p.category}
                  </td>
                  <td className="px-4 py-3 text-surface-500 text-xs max-w-[160px] truncate">
                    {p.supplier}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-red-600">{p.palPrice}</td>
                  <td className="px-4 py-3 text-right text-surface-600">{p.stock}</td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => handleToggle(p.id, p.enabled)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-all ${
                        p.enabled
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-surface-100 text-surface-400 hover:bg-surface-200"
                      }`}
                    >
                      {p.enabled ? "Published" : "Unpublished"}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => router.push(`/admin/products/${p.id}/edit`)}
                        className="text-xs text-brand-600 hover:text-brand-800 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id, p.title)}
                        className="text-xs text-red-500 hover:text-red-700 font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
