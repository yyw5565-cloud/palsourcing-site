"use client";

import { useState, useEffect } from "react";
import { useUser } from "@/context/UserContext";

interface ProductItem {
  id: number;
  category: string;
  title: string;
  spec: string;
  supplier: string;
  marketPrice: string;
  palPrice: string;
  moq: string;
  discount: string;
  badge: string;
  image: string;
  bg: string;
  industries: string[];
  tags: string[];
  stock: number;
}

const CATEGORIES = [
  { id: "all", label: "All Products", icon: "📦" },
  { id: "electronics", label: "Electronics", icon: "🔌" },
  { id: "hardware", label: "Hardware & Tools", icon: "🔧" },
  { id: "machinery", label: "Used Machinery", icon: "⚙️" },
  { id: "packaging", label: "Packaging", icon: "📋" },
  { id: "chemical", label: "Chemicals", icon: "🧪" },
  { id: "textile", label: "Textiles", icon: "🧵" },
  { id: "collectibles", label: "Collectibles", icon: "🏺" },
];

export default function PalBase() {
  const { user, isLoggedIn, industryLabel, industryIcon } = useUser();
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"default" | "discount" | "price-low">("default");

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (isLoggedIn && user?.industry) params.set("industry", user.industry);
    fetch(`/api/products?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []))
      .finally(() => setLoading(false));
  }, [isLoggedIn, user?.industry]);

  const filtered = products.filter(
    (p) => activeCategory === "all" || p.category === activeCategory
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "discount") {
      const da = parseInt(a.discount.replace(/[^0-9]/g, "") || "0");
      const db = parseInt(b.discount.replace(/[^0-9]/g, "") || "0");
      return db - da;
    }
    if (sortBy === "price-low") {
      const pa = parseFloat(a.palPrice.replace(/[$,]/g, ""));
      const pb = parseFloat(b.palPrice.replace(/[$,]/g, ""));
      return pa - pb;
    }
    return 0;
  });

  return (
    <section id="palbase" className="py-24 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ───── Personalized Welcome ───── */}
        {isLoggedIn && user && (
          <div className="mb-10 bg-gradient-to-r from-brand-600 to-violet-600 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
            <div className="flex items-start gap-4">
              <span className="text-4xl">{industryIcon}</span>
              <div>
                <h3 className="text-xl font-bold mb-1">
                  Welcome back, {user.name}
                </h3>
                <p className="text-white/70 text-sm max-w-xl">
                  We&apos;ve curated these products for your industry ({industryLabel}).
                  They come from chamber-verified suppliers matching your business profile.
                  {user.interests?.length ? ` You follow ${user.interests.length} sub-categories.` : ""}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                🏢 {user.company || "Individual Buyer"}
              </span>
              <span className="text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                {industryIcon} {industryLabel}
              </span>
              {user.interests?.slice(0, 3).map((int) => (
                <span key={int} className="text-xs bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full">
                  #{int}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ───── Non-logged-in prompt ───── */}
        {!isLoggedIn && (
          <div className="mb-10 bg-gradient-to-r from-surface-800 to-surface-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold mb-1">👋 Get personalized picks</h3>
                <p className="text-white/60 text-sm max-w-lg">
                  Register and select your industry — PalBase will show you the most relevant products. Showing all products now.
                </p>
              </div>
              <a
                href="/register"
                className="shrink-0 bg-white text-surface-900 font-semibold px-6 py-2.5 rounded-full hover:shadow-xl transition-all text-sm text-center"
              >
                Register Free →
              </a>
            </div>
          </div>
        )}

        {/* ───── Section Header ───── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🏪</span>
              <span className="text-sm font-semibold text-brand-600 bg-brand-100 px-3 py-1 rounded-full">
                PalBase™
              </span>
              {isLoggedIn && (
                <span className="text-xs bg-brand-50 text-brand-500 px-2 py-0.5 rounded-full border border-brand-200">
                  Personalized
                </span>
              )}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900">
              {isLoggedIn ? `${industryLabel} · Top Picks` : "Global Sourcing Warehouse"}
            </h2>
            <p className="text-surface-500 mt-1 max-w-xl">
              {isLoggedIn
                ? `Based on your industry, we found ${products.length} matching products from chamber-direct suppliers.`
                : `Chamber-direct factory pricing — 26-39% below market. Every product verified by sourcing experts.`}
            </p>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-surface-400">Sort:</span>
            {[
              { key: "default", label: "Recommended" },
              { key: "discount", label: "Biggest Deal" },
              { key: "price-low", label: "Lowest Price" },
            ].map((s) => (
              <button
                key={s.key}
                onClick={() => setSortBy(s.key as typeof sortBy)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  sortBy === s.key
                    ? "bg-brand-600 text-white font-medium"
                    : "bg-white text-surface-500 hover:text-surface-800 border border-surface-200"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* ───── Category Tabs ───── */}
        <div className="overflow-x-auto pb-2 mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-2 min-w-max">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-600/30"
                    : "bg-white text-surface-600 border border-surface-200 hover:border-brand-300 hover:text-brand-600"
                }`}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* ───── Product Grid ───── */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl border border-surface-200 overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-surface-200" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-surface-200 rounded w-3/4" />
                  <div className="h-3 bg-surface-100 rounded w-1/2" />
                  <div className="h-5 bg-surface-200 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">📭</span>
            <p className="text-surface-400">
              {isLoggedIn
                ? `No products yet in the "${industryLabel}" category. We're adding more soon!`
                : "No products available"}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sorted.map((product) => {
              const isRelevant = isLoggedIn && user?.industry && product.industries.includes(user.industry);
              return (
                <a
                  key={product.id}
                  href="#"
                  className={`group bg-white rounded-xl border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                    isRelevant
                      ? "border-brand-300 ring-1 ring-brand-200"
                      : "border-surface-200"
                  }`}
                >
                  {/* Product Image */}
                  <div
                    className={`relative aspect-[4/3] bg-gradient-to-br ${product.bg} flex items-center justify-center overflow-hidden`}
                  >
                    <span className="text-6xl sm:text-7xl opacity-50 group-hover:scale-110 transition-transform duration-500">
                      {product.image}
                    </span>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full shadow-lg">
                        {product.badge}
                      </span>
                      <span className="bg-green-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full shadow-lg">
                        {product.discount} off market
                      </span>
                      {isRelevant && (
                        <span className="bg-brand-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full shadow-lg flex items-center gap-1">
                          <span>⭐</span> For You
                        </span>
                      )}
                    </div>

                    {/* Quick view overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white text-sm font-medium bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        View Details →
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-surface-900 text-sm leading-snug mb-0.5 line-clamp-1 group-hover:text-brand-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-xs text-surface-400 mb-2">{product.spec}</p>

                    {/* Supplier */}
                    <p className="text-xs text-surface-500 mb-2 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      {product.supplier}
                    </p>

                    {/* Price */}
                    <div className="flex items-end gap-2 mb-2">
                      <span className="text-xl font-bold text-red-600">
                        {product.palPrice}
                      </span>
                      <span className="text-xs text-surface-400 line-through mb-0.5">
                        {product.marketPrice}
                      </span>
                    </div>

                    {/* MOQ + Enquire */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-surface-400 bg-surface-100 px-2 py-0.5 rounded">
                        MOQ {product.moq}
                      </span>
                      <span className="text-xs font-medium text-brand-600 group-hover:text-brand-700 transition-colors">
                        Get Quote →
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {/* View All CTA */}
        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-white border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white font-semibold px-8 py-3 rounded-full transition-all"
          >
            Browse 500+ Products
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

        {/* Trust badges */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: "✅", title: "Factory Direct", desc: "Chamber-verified pricing" },
            { icon: "🔍", title: "On-Site Inspection", desc: "Experts verify in person" },
            { icon: "🛡️", title: "Quality Guarantee", desc: "Not as described? Full refund" },
            { icon: "📦", title: "Group Buying", desc: "Combine orders, save 15-30%" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-white rounded-xl border border-surface-200 p-4"
            >
              <span className="text-xl">{item.icon}</span>
              <div>
                <div className="text-sm font-semibold text-surface-800">{item.title}</div>
                <div className="text-xs text-surface-500">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
