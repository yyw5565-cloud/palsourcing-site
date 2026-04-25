import Image from "next/image";

const FOOTER_LINKS = {
  Services: [
    { label: "Monthly Subscription", href: "/pricing" },
    { label: "Group Buying", href: "#group-buying" },
    { label: "Insurance", href: "#insurance" },
    { label: "Logistics", href: "#logistics" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Experts", href: "#experts" },
    { label: "Case Studies", href: "#case-studies" },
    { label: "Careers", href: "#careers" },
  ],
  Support: [
    { label: "Help Center", href: "#help" },
    { label: "Terms of Service", href: "#terms" },
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Contact Us", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-surface-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Image
              src="/logo.svg"
              alt="PalSourcing"
              width={160}
              height={38}
              className="h-8 w-auto brightness-0 invert mb-4"
            />
            <p className="text-surface-400 text-sm leading-relaxed mb-6">
              The trusted cross-border procurement platform.
              Fixed monthly fee. Zero markup. Every transaction transparent.
            </p>
            <div className="flex items-center gap-4">
              {["in", "X", "Y", "T"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 bg-surface-800 hover:bg-brand-600 rounded-lg flex items-center justify-center text-xs font-bold text-surface-300 hover:text-white transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-surface-300 mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-surface-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-surface-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-surface-500">
          <p>© 2026 PalSourcing. All rights reserved.</p>
          <p>Built with trust. No markups. Ever.</p>
        </div>
      </div>
    </footer>
  );
}
