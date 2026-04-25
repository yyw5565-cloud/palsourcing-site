"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, enabled: 0, categories: 0, users: 0 });

  useEffect(() => {
    Promise.all([
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/users").then((r) => r.json()),
    ]).then(([prodData, userData]) => {
      const products = prodData.products || [];
      const cats = new Set(products.map((p: any) => p.category));
      setStats({
        products: products.length,
        enabled: products.filter((p: any) => p.enabled !== false).length,
        categories: cats.size,
        users: (userData.users || []).length,
      });
    });
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-surface-900 mb-8">Admin Dashboard</h1>

      <div className="grid sm:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Total Products", value: stats.products, color: "from-brand-500 to-violet-500" },
          { label: "Published", value: stats.enabled, color: "from-green-500 to-emerald-500" },
          { label: "Categories", value: stats.categories, color: "from-amber-500 to-orange-500" },
          { label: "Registered Users", value: stats.users, color: "from-cyan-500 to-blue-500" },
        ].map((s, i) => (
          <div
            key={i}
            className={`bg-gradient-to-br ${s.color} rounded-2xl p-6 text-white shadow-lg`}
          >
            <div className="text-4xl font-extrabold mb-1">{s.value}</div>
            <div className="text-sm opacity-80">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-4 flex-wrap">
        <Link
          href="/admin/products"
          className="bg-white border border-surface-200 rounded-xl px-6 py-4 hover:shadow-md transition-all flex items-center gap-3"
        >
          <span className="text-2xl">📦</span>
          <div>
            <div className="font-semibold text-surface-900">Manage Products</div>
            <div className="text-sm text-surface-400">Add, edit, and remove products</div>
          </div>
        </Link>
        <Link
          href="/admin/products/new"
          className="bg-brand-600 text-white rounded-xl px-6 py-4 hover:bg-brand-700 transition-all flex items-center gap-3"
        >
          <span className="text-2xl">➕</span>
          <div>
            <div className="font-semibold">Add Product</div>
            <div className="text-sm text-white/70">Publish new products to PalBase</div>
          </div>
        </Link>
        <Link
          href="/admin/users"
          className="bg-white border border-surface-200 rounded-xl px-6 py-4 hover:shadow-md transition-all flex items-center gap-3"
        >
          <span className="text-2xl">👥</span>
          <div>
            <div className="font-semibold text-surface-900">Manage Users</div>
            <div className="text-sm text-surface-400">View registered users and activity</div>
          </div>
        </Link>
      </div>
    </div>
  );
}
