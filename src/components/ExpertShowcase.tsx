"use client";

import { useRef, useEffect, useState } from "react";

const EXPERTS = [
  {
    name: "Zhang Weiqiang",
    title: "Senior Sourcing Agent",
    experience: "15 yrs · Electronics Components",
    location: "Shenzhen, China",
    rating: 4.9,
    reviews: 128,
    speciality: "Electronics & Semiconductors",
    cnName: "张伟强",
    verified: true,
  },
  {
    name: "Mei-Ling Chen",
    title: "Regional Sourcing Manager",
    experience: "12 yrs · Machinery & Equipment",
    location: "Shanghai, China",
    rating: 4.8,
    reviews: 96,
    speciality: "Industrial Equipment, Mechanical Parts",
    cnName: "陈美玲",
    verified: true,
  },
  {
    name: "Raj Patel",
    title: "Global Supply Chain Consultant",
    experience: "18 yrs · Multi-Category Sourcing",
    location: "Singapore",
    rating: 4.9,
    reviews: 203,
    speciality: "Chemicals & Packaging Materials",
    verified: true,
  },
  {
    name: "Wang Lihua",
    title: "Senior Procurement Specialist",
    experience: "10 yrs · Hardware & Construction",
    location: "Foshan, China",
    rating: 4.7,
    reviews: 75,
    speciality: "Hardware Tools, Building Materials",
    cnName: "王丽华",
    verified: true,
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

export default function ExpertShowcase() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="experts" className="py-24 bg-surface-50">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div>
            <span className="inline-block text-sm font-semibold text-brand-600 bg-brand-50 px-4 py-1.5 rounded-full mb-4">
              Our Experts
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-900">
              [Subscribers Only] Dedicated Sourcing Professionals
            </h2>
            <p className="text-lg text-surface-500 mt-3 max-w-2xl">
              Every expert is chamber-certified, triple background-checked, averaging 10+ years of industry experience
            </p>
          </div>
          <a
            href="#all-experts"
            className="shrink-0 inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-semibold transition-colors"
          >
            View All Experts
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERTS.map((expert, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-surface-100 p-6 hover:shadow-xl hover:shadow-surface-200/50 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Avatar */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-2xl font-bold mb-4">
                {expert.name[0]}
              </div>

              {/* Name & Title */}
              <h3 className="text-lg font-bold text-surface-900 flex items-center gap-2">
                {expert.name}
                {expert.verified && (
                  <svg
                    className="w-4 h-4 text-brand-500 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </h3>
              <p className="text-sm text-brand-600 font-medium mt-0.5">
                {expert.title}
              </p>

              {/* Chinese name */}
              {expert.cnName && (
                <p className="text-xs text-surface-400 mt-0.5">{expert.cnName}</p>
              )}

              {/* Divider */}
              <div className="my-4 border-t border-surface-100" />

              {/* Details */}
              <div className="space-y-2 text-sm text-surface-500">
                <p>💼 {expert.experience}</p>
                <p>📍 {expert.location}</p>
                <p>🎯 {expert.speciality}</p>
              </div>

              {/* Rating */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold text-surface-800">{expert.rating}</span>
                  <span className="text-surface-400">({expert.reviews})</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
