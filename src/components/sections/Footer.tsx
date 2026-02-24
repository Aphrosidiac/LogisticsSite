"use client";

import { motion } from "framer-motion";

const links = {
  Services: ["Air Freight", "Sea Freight", "Road Transport", "Warehousing", "Customs Clearance"],
  Company: ["About Us", "Careers", "Press", "Blog", "Partners"],
  Support: ["Help Center", "Contact Us", "Track Shipment", "API Docs", "Status Page"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Compliance"],
};

const socials = [
  { label: "Twitter", icon: "𝕏", href: "#" },
  { label: "LinkedIn", icon: "in", href: "#" },
  { label: "Instagram", icon: "◻", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-purple-900/20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)] to-[#030208]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Top row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 space-y-5">
            <a href="#" className="flex items-center gap-2.5 group w-fit">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3" />
                  <rect x="9" y="11" width="14" height="10" rx="2" />
                  <circle cx="12" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                <span className="gradient-text">Logistics</span>
              </span>
            </a>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">
              Moving the world forward with precision logistics, cutting-edge technology, and a relentless commitment to your success.
            </p>

            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -2, scale: 1.05 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold text-[var(--text-muted)] hover:text-white transition-colors"
                  style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.15)" }}
                  aria-label={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items], colIndex) => (
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: colIndex * 0.08 }}
            >
              <h4 className="text-sm font-semibold text-white mb-4 tracking-wide">{section}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-[var(--text-muted)] hover:text-white transition-colors duration-200 hover:translate-x-0.5 inline-block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-purple-900/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Logistics Co. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              All systems operational
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              Made with <span className="text-purple-400">♥</span> for the future of logistics
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
