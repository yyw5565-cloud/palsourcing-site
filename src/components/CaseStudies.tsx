"use client";

import { useRef, useEffect, useState } from "react";

const CASES = [
  {
    category: "Electronics",
    title: "Shenzhen Factory → Silicon Valley Startup",
    description:
      "A US startup needed IoT modules in bulk. Our sourcing expert found a direct factory in Shenzhen's Huaqiangbei district — 32% cheaper than their existing supplier. Monthly fee: $300. Annual savings: $180K.",
    metrics: [
      { label: "Cost Reduction", value: "32%" },
      { label: "Annual Savings", value: "$180K" },
      { label: "Response Time", value: "24h" },
    ],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    category: "Used Machinery",
    title: "German Injection Molders → SE Asia Factory",
    description:
      "An Indonesian manufacturer needed used injection molding machines. Our expert inspected on-site, video-witnessed the test run, and arranged third-party inspection. The client was so satisfied they ordered 3 more units.",
    metrics: [
      { label: "Machines Sourced", value: "4" },
      { label: "Pass Rate", value: "100%" },
      { label: "Repeat Orders", value: "+3" },
    ],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    category: "Group Buying",
    title: "30 SMEs Joint-Purchase Steel",
    description:
      "30 Southeast Asian SMEs combined their orders through PalSourcing's group-buying feature. Negotiated bulk pricing directly from Chinese steel mills — saving $85/ton. Total order value: $2.4M.",
    metrics: [
      { label: "Joined Buyers", value: "30" },
      { label: "Savings/Ton", value: "$85" },
      { label: "Order Value", value: "$2.4M" },
    ],
    gradient: "from-amber-500 to-orange-500",
  },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

export default function CaseStudies() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="case-studies" className="py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-brand-600 bg-brand-50 px-4 py-1.5 rounded-full mb-4">
            Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 mb-4">
            Success Stories
          </h2>
          <p className="text-lg text-surface-500 max-w-2xl mx-auto">
            Real results from real buyers — how PalSourcing cuts costs and streamlines global procurement
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {CASES.map((c, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl border border-surface-100 overflow-hidden hover:shadow-2xl hover:shadow-surface-200/50 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Color Bar */}
              <div className={`h-2 bg-gradient-to-r ${c.gradient}`} />

              <div className="p-8">
                {/* Category Badge */}
                <span
                  className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-4 bg-gradient-to-r ${c.gradient} text-white`}
                >
                  {c.category}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-surface-900 mb-3">
                  {c.title}
                </h3>

                {/* Description */}
                <p className="text-surface-500 text-sm leading-relaxed mb-6">
                  {c.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-surface-100">
                  {c.metrics.map((m, j) => (
                    <div key={j} className="text-center">
                      <div className="text-lg font-extrabold text-brand-600">
                        {m.value}
                      </div>
                      <div className="text-xs text-surface-400">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Bar */}
        <div className="mt-16 text-center">
          <p className="text-sm text-surface-400 mb-6">Trusted by procurement teams worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-40">
            {["TechCorp", "BuildPro", "InnoSource", "GlobalMfg", "EcoTrade", "PacificLog"].map(
              (name) => (
                <span
                  key={name}
                  className="text-lg font-bold text-surface-400 tracking-wider"
                >
                  {name}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
