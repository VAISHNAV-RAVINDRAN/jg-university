import { ArrowUpRight } from "lucide-react";

const footerLinks = {
  Programmes: [
    "Undergraduate",
    "Postgraduate",
    "Doctoral (Ph.D.)",
    "Certificate Courses",
    "Online Learning",
  ],
  University: [
    "About JGU",
    "Leadership",
    "Accreditations",
    "Rankings",
    "Campus Life",
  ],
  Admissions: [
    "How to Apply",
    "Eligibility",
    "Scholarships",
    "Fee Structure",
    "International Students",
  ],
  Connect: [
    "Contact Us",
    "Media & Press",
    "Alumni Network",
    "Industry Partners",
    "Careers at JGU",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Top row */}
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <span className="font-display font-bold text-navy-950 text-sm">JG</span>
              </div>
              <span className="font-display font-semibold text-white text-sm">JG University</span>
            </div>
            <p className="font-body text-white/40 text-sm leading-relaxed mb-5">
              A UGC-approved, tech-driven university shaping the leaders of tomorrow.
            </p>
            <p className="font-body text-gold-400 text-xs tracking-widest uppercase font-medium">
              Est. 1965 · Ahmedabad
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-body font-semibold text-white text-xs tracking-[0.12em] uppercase mb-4">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-white/40 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1 group"
                    >
                      {link}
                      <ArrowUpRight
                        size={10}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-white/25 text-xs">
            © {new Date().getFullYear()} JG University, Ahmedabad. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Sitemap"].map((link) => (
              <a
                key={link}
                href="#"
                className="font-body text-white/25 hover:text-white/60 text-xs transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
