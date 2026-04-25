"use client";

import { useRef, useEffect, useState } from "react";

const CATEGORIES = [
  { value: "standard", label: "Standard (Electronics, Hardware, etc.)" },
  { value: "non-standard", label: "Non-Standard (Used Machinery, Collectibles)" },
  { value: "group", label: "Group Buying" },
  { value: "other", label: "Other" },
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

export default function SourcingRequest() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="sourcing-request" className="py-24 bg-surface-50">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-brand-600 bg-brand-50 px-4 py-1.5 rounded-full mb-4">
            Start Sourcing
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 mb-4">
            Submit Your Sourcing Request
          </h2>
          <p className="text-lg text-surface-500 max-w-2xl mx-auto">
            Tell us what you need — our sourcing experts will provide a tailored solution within 24 hours
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl shadow-surface-200/50 border border-surface-100 p-8 sm:p-10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // TODO: Handle form submission
              }}
              className="space-y-6"
            >
              {/* Row 1: Product */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-surface-700 mb-2">
                    Product Category *
                  </label>
                  <select
                    className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all appearance-none"
                    required
                  >
                    <option value="">Select category</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-surface-700 mb-2">
                    Estimated Quantity
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1,000 pcs / 5 tons"
                    className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                  />
                </div>
              </div>

              {/* Row 2: Name + Contact */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-surface-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Full name"
                    className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-surface-700 mb-2">
                    Email / Phone *
                  </label>
                  <input
                    type="text"
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Row 3: Description */}
              <div>
                <label className="block text-sm font-semibold text-surface-700 mb-2">
                  Detailed Description *
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe your sourcing needs: product name, specifications, quantity, target budget, origin preference, etc."
                  className="w-full px-4 py-3 bg-surface-50 border border-surface-200 rounded-xl text-surface-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all resize-none"
                  required
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white font-semibold px-10 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-brand-200"
              >
                Submit Request
              </button>
            </form>

            <p className="mt-4 text-sm text-surface-400">
              * By submitting, you agree to our{" "}
              <a href="#" className="text-brand-600 hover:underline">
                Terms of Service
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
