import Header from "@/components/Header";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";

export default function PricingPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero banner for pricing page */}
        <section className="pt-32 pb-16 bg-gradient-to-br from-brand-600 to-violet-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block text-sm font-semibold bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full mb-4">
              Subscription Plans
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Choose the Right Plan for You
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Fixed monthly fee, zero markup. All plans include a dedicated sourcing agent and quality assurance.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <PricingSection dark={false} />

        {/* FAQ Section */}
        <section className="py-24 bg-surface-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-surface-900 text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                { q: "Does the monthly fee cover the cost of goods?", a: "No. The monthly fee covers sourcing services only. Goods are billed at source cost with no hidden markup." },
                { q: "Can I cancel anytime?", a: "Yes. All plans are month-to-month. Cancel anytime — no charges for the next billing cycle." },
                { q: "What if you can't find what I need?", a: "Our sourcing experts will provide multiple alternatives. If we truly can't meet your needs, that sourcing cycle is not counted." },
                { q: "Does the Enterprise plan support team collaboration?", a: "Yes. The Enterprise plan includes a team workspace with multi-user collaboration, approval workflows, and an independent audit trail." },
              ].map((faq, i) => (
                <details
                  key={i}
                  className="group bg-white rounded-xl border border-surface-200 overflow-hidden"
                >
                  <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-sm font-semibold text-surface-800 hover:text-brand-600 transition-colors">
                    {faq.q}
                    <svg
                      className="w-4 h-4 text-surface-400 group-open:rotate-180 transition-transform shrink-0 ml-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-4 text-sm text-surface-500 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-16 bg-white border-y border-surface-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: "500+", label: "Global Buyers" },
                { number: "120+", label: "Certified Experts" },
                { number: "$50M+", label: "Total Procurement" },
                { number: "98.5%", label: "Satisfaction Rate" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl sm:text-4xl font-extrabold text-brand-600">{stat.number}</div>
                  <div className="text-sm text-surface-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-brand-600">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Not sure which plan fits?
            </h2>
            <p className="text-lg text-white/70 mb-8">
              Book a free consultation — our experts will recommend the best plan for your business.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white text-brand-600 font-semibold px-8 py-3.5 rounded-full hover:shadow-2xl hover:scale-105 transition-all"
            >
              Book Consultation
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
