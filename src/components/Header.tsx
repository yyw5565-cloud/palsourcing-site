"use client";

import { useState } from "react";
import Image from "next/image";
import { useUser } from "@/context/UserContext";

const NAV_LINKS = [
  { label: "Pricing", href: "/pricing" },
  { label: "Submit Request", href: "/sourcing" },
  { label: "Group Buying", href: "#group-buying" },
  { label: "Our Experts", href: "#experts" },
  { label: "Insurance", href: "#insurance" },
  { label: "Logistics", href: "#logistics" },
  { label: "About Us", href: "#about" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isLoggedIn, logout, industryIcon } = useUser();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-surface-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo.svg"
              alt="PalSourcing"
              width={160}
              height={38}
              className="h-8 w-auto"
              priority
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-surface-600 hover:text-brand-600 rounded-lg hover:bg-brand-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Auth */}
          <div className="hidden lg:flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <span className="text-xs bg-brand-50 text-brand-700 px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
                  <span>{industryIcon}</span>
                  {user!.name}
                </span>
                <button
                  onClick={logout}
                  className="text-sm text-surface-400 hover:text-red-500 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <a
                  href="/register"
                  className="text-sm font-medium text-surface-600 hover:text-brand-600 transition-colors px-3 py-2"
                >
                  Register
                </a>
                <a
                  href="#"
                  className="text-sm font-semibold text-surface-700 hover:text-brand-600 transition-colors px-2 py-2"
                >
                  Sign In
                </a>
              </>
            )}
            <a
              href="#get-started"
              className="text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-brand-200"
            >
              Subscribe Now
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-surface-500 hover:bg-surface-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-surface-100 bg-white animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-surface-600 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <hr className="my-3 border-surface-100" />
            {isLoggedIn ? (
              <>
                <div className="px-3 py-2.5 text-sm text-surface-500">
                  {industryIcon} {user!.name} · {user!.company || "No company"}
                </div>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="block w-full text-left px-3 py-2.5 text-sm text-red-500"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <a
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm font-semibold text-surface-700 text-center"
                >
                  Register
                </a>
                <a
                  href="#"
                  className="block px-3 py-2.5 text-sm font-semibold text-surface-700 text-center"
                >
                  Sign In
                </a>
              </>
            )}
            <a
              href="#get-started"
              className="block px-3 py-2.5 text-sm font-semibold text-white bg-brand-600 rounded-full text-center"
            >
              Subscribe Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
