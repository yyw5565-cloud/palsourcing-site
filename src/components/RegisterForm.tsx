"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { INDUSTRIES } from "@/lib/types";

export default function RegisterForm() {
  const router = useRouter();
  const { register } = useUser();

  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [industry, setIndustry] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedIndustry = INDUSTRIES.find((i) => i.id === industry);

  const toggleInterest = (id: string) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company, email, industry, interests }),
      });

      register({
        id: crypto.randomUUID().slice(0, 8),
        name,
        company,
        email,
        industry,
        interests,
        createdAt: new Date().toISOString(),
      });

      router.push("/");
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-10">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            step === 1 ? "bg-brand-600 text-white" : "bg-brand-100 text-brand-500"
          }`}
        >
          1
        </div>
        <div className="h-0.5 w-12 bg-surface-200 rounded" />
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            step === 2 ? "bg-brand-600 text-white" : "bg-brand-100 text-brand-500"
          }`}
        >
          2
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-surface-900 mb-1">Basic Information</h3>
            <p className="text-sm text-surface-500">Fill in your contact details</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Smith"
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Company Name
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Shenzhen Innovation Tech Co."
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Email *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-2.5 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all"
            />
          </div>

          <button
            onClick={() => {
              if (!name || !email) {
                setError("Please fill in your name and email.");
                return;
              }
              setError("");
              setStep(2);
            }}
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 rounded-xl transition-all"
          >
            Next → Select Industry
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-surface-900 mb-1">Industry Preference</h3>
            <p className="text-sm text-surface-500">
              Select your industry and areas of interest — we&apos;ll recommend the most relevant products
            </p>
          </div>

          {/* Industry selection */}
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-3">
              Your Industry *
            </label>
            <div className="grid grid-cols-2 gap-3">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind.id}
                  onClick={() => {
                    setIndustry(ind.id);
                    setInterests([]);
                  }}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                    industry === ind.id
                      ? "border-brand-500 bg-brand-50"
                      : "border-surface-200 hover:border-surface-300 bg-white"
                  }`}
                >
                  <span className="text-2xl">{ind.icon}</span>
                  <span
                    className={`font-medium text-sm ${
                      industry === ind.id ? "text-brand-700" : "text-surface-700"
                    }`}
                  >
                    {ind.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Sub-interests */}
          {selectedIndustry && (
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-3">
                Areas of Interest
              </label>
              <div className="flex flex-wrap gap-2">
                {selectedIndustry.subInterests.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => toggleInterest(sub.id)}
                    className={`px-4 py-2 rounded-full text-sm border transition-all ${
                      interests.includes(sub.id)
                        ? "bg-brand-600 text-white border-brand-600"
                        : "bg-white text-surface-600 border-surface-200 hover:border-brand-300"
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="flex-1 bg-white border border-surface-200 text-surface-700 font-semibold py-3 rounded-xl hover:bg-surface-50 transition-all"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={!industry || loading}
              className={`flex-1 font-semibold py-3 rounded-xl transition-all ${
                !industry || loading
                  ? "bg-surface-200 text-surface-400 cursor-not-allowed"
                  : "bg-brand-600 hover:bg-brand-700 text-white"
              }`}
            >
              {loading ? "Registering..." : "Complete Registration"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
