import Header from "@/components/Header";
import SourcingRequest from "@/components/SourcingRequest";
import Footer from "@/components/Footer";

export default function SourcingPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block text-sm font-semibold bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full mb-4">
              Submit a Request
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
              Tell Us What You Need
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Standard or non-standard — our sourcing experts will find the best supplier and price within 24 hours.
            </p>
          </div>
        </section>

        {/* Sourcing form */}
        <SourcingRequest />

        {/* How it works */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block text-sm font-semibold text-brand-600 bg-brand-50 px-4 py-1.5 rounded-full mb-4">
                How It Works
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 mb-4">
                Four Steps to Source Smarter
              </h2>
            </div>
            <div className="grid sm:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Submit Request", desc: "Product name, specs, quantity, and budget" },
                { step: "02", title: "AI + Expert Match", desc: "System auto-parses your needs and matches the best expert" },
                { step: "03", title: "Expert Connects", desc: "Your dedicated agent provides quotes and supply-chain solutions" },
                { step: "04", title: "Inspect & Deliver", desc: "Video inspection, logistics tracking, quality guarantee" },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 bg-brand-600 text-white text-lg font-bold rounded-xl flex items-center justify-center mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-surface-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-surface-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service scope */}
        <section className="py-24 bg-surface-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block text-sm font-semibold text-brand-600 bg-brand-50 px-4 py-1.5 rounded-full mb-4">
                Our Coverage
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 mb-4">
                What We Source
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "🔌", title: "Electronics", desc: "IC chips, PCB, sensors, connectors — full spectrum electronic components" },
                { icon: "🔧", title: "Hardware & Tools", desc: "Bearings, valves, fasteners, molds, cutting tools" },
                { icon: "⚙️", title: "Used Machinery", desc: "CNC, injection molders, boilers (video-inspected)" },
                { icon: "📋", title: "Packaging", desc: "Cartons, shrink wrap, pallets, cushioning for export" },
                { icon: "🧪", title: "Chemicals", desc: "Resins, solvents, additives — with MSDS compliance" },
                { icon: "🏺", title: "Niche & Collectibles", desc: "Antiques, art, ceramics — appraisal & valuation" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-surface-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all"
                >
                  <span className="text-3xl mb-3 block">{item.icon}</span>
                  <h3 className="font-semibold text-surface-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-surface-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
