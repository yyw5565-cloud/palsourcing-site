export default function PricingSection({ dark = true }: { dark?: boolean }) {
  const bg = dark ? "bg-surface-900" : "bg-white";
  const cardBg = dark ? "bg-white/5 border-white/10" : "bg-white border-surface-200 shadow-xl shadow-surface-200/50";
  const cardHover = dark ? "hover:border-white/20" : "hover:border-brand-300";
  const textColor = dark ? "text-white" : "text-surface-900";
  const descColor = dark ? "text-surface-400" : "text-surface-500";
  const badgeBg = dark ? "bg-brand-900/50 text-brand-300" : "bg-brand-50 text-brand-600";

  const plans = [
    {
      plan: "Starter", price: "$200", desc: "/mo · For small businesses",
      features: ["1 dedicated sourcing agent", "5 sourcing requests / month", "Basic inspection report"],
    },
    {
      plan: "Professional", price: "$350", desc: "/mo · For growing companies", popular: true,
      features: ["1 senior sourcing expert", "15 sourcing requests / month", "Video inspection + detailed report", "Group buying access"],
    },
    {
      plan: "Enterprise", price: "$500", desc: "/mo · For large organizations",
      features: ["Multi-agent team", "Unlimited requests", "Audit trail & logs", "Priority support + dedicated account"],
    },
  ];

  return (
    <section className={`py-24 ${bg}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className={`inline-block text-sm font-semibold px-4 py-1.5 rounded-full mb-4 ${badgeBg}`}>
          Simple, Transparent Pricing
        </span>
        <h2 className={`text-3xl sm:text-4xl font-bold ${textColor} mb-4`}>
          No hidden markups. Just results.
        </h2>
        <p className={`text-lg ${descColor} max-w-2xl mx-auto mb-10`}>
          No matter the order value — you only pay a fixed monthly fee. Products are billed at source cost. Every penny is accounted for.
        </p>
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-6 text-left transition-all hover:-translate-y-1 hover:shadow-2xl ${cardBg} ${cardHover} ${
                plan.popular && dark ? "border-brand-500 bg-brand-600/10 shadow-xl shadow-brand-500/20" : ""
              } ${plan.popular && !dark ? "border-brand-500 ring-2 ring-brand-500" : ""}`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className={`text-lg font-bold ${textColor} mb-1`}>{plan.plan}</h3>
              <div className="mb-4">
                <span className={`text-4xl font-extrabold ${textColor}`}>{plan.price}</span>
                <span className={`text-sm ml-1 ${descColor}`}>{plan.desc}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-surface-400">
                    <svg className="w-4 h-4 text-green-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`block text-center font-semibold py-3 rounded-xl transition-all ${
                  plan.popular
                    ? "bg-brand-600 hover:bg-brand-700 text-white"
                    : dark
                      ? "bg-white/10 hover:bg-white/20 text-white"
                      : "bg-surface-100 hover:bg-surface-200 text-surface-800"
                }`}
              >
                Choose {plan.plan}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
