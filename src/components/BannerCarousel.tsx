"use client";

import { useState, useEffect, useCallback } from "react";

const SLIDES = [
  {
    title: "Zero Markup. Flat Monthly Fee.",
    subtitle: "Pay for the service, not the goods.",
    description:
      "No hidden commissions, no percentage-based fees. PalSourcing charges a fixed monthly subscription — products are billed at source cost. Every dollar is transparent.",
    cta: "See Pricing",
    ctaHref: "/pricing",
    gradient: "from-brand-600 to-violet-600",
  },
  {
    title: "10+ Years Sourcing Experts",
    subtitle: "Verified procurement specialists at your service",
    description:
      "Every sourcing expert is chamber-certified, background-checked, and field-tested. 10+ years industry experience — working for you at a fraction of the cost.",
    cta: "Meet Our Experts",
    ctaHref: "#experts",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Global Supply Chain Coverage",
    subtitle: "From electronics to heavy machinery — we find it all",
    description:
      "Standard items (hardware, electronics) at factory-direct prices. Non-standard items (used machinery, collectibles) with on-site inspection and video verification.",
    cta: "Submit a Request",
    ctaHref: "/sourcing",
    gradient: "from-amber-500 to-orange-600",
  },
];

export default function BannerCarousel() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 600);
    },
    [isTransitioning]
  );

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = SLIDES[current];

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-surface-900">
      {/* Background Gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} opacity-90 transition-all duration-700`}
      />

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25px 25px, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Cross-Border Procurement Simplified
          </div>

          {/* Title */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-4 transition-all duration-500"
          >
            {slide.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl font-semibold text-white/80 mb-4">
            {slide.subtitle}
          </p>

          {/* Description */}
          <p className="text-lg text-white/60 max-w-xl mb-8 leading-relaxed">
            {slide.description}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a
              href={slide.ctaHref}
              className="inline-flex items-center gap-2 bg-white text-surface-900 font-semibold px-7 py-3.5 rounded-full hover:shadow-2xl hover:scale-105 transition-all"
            >
              {slide.cta}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white border border-white/20 hover:border-white/40 px-7 py-3.5 rounded-full transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 lg:w-12 lg:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 lg:w-12 lg:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all rounded-full ${
              i === current
                ? "w-8 h-2.5 bg-white"
                : "w-2.5 h-2.5 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
