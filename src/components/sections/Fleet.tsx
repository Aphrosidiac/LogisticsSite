"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fleet = [
  {
    id: "curtainsider",
    name: "Curtainsider",
    type: "General Cargo",
    capacity: "24 tonnes",
    volume: "90 m³",
    length: "13.6 m",
    desc: "Our most versatile workhorse. Side-curtain access for easy forklift loading. Handles everything from palletised goods to machinery.",
    color: "#8B5CF6",
    tags: ["Pallets", "Machinery", "Retail", "Construction"],
    count: 220,
    svg: (
      <svg viewBox="0 0 280 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
        {/* Trailer */}
        <rect x="2" y="22" width="188" height="58" rx="3" fill="#1E1040" stroke="#8B5CF6" strokeWidth="1.5"/>
        <line x1="2" y1="51" x2="190" y2="51" stroke="#8B5CF6" strokeOpacity="0.3" strokeWidth="1"/>
        {/* curtain lines */}
        {[30,60,90,120,150].map(x => (
          <line key={x} x1={x} y1="22" x2={x} y2="80" stroke="#8B5CF6" strokeOpacity="0.2" strokeWidth="0.8" strokeDasharray="3 2"/>
        ))}
        <rect x="2" y="22" width="188" height="5" rx="2" fill="#8B5CF6" fillOpacity="0.4"/>
        {/* Cab */}
        <rect x="190" y="30" width="62" height="50" rx="4" fill="#2D1F5E" stroke="#8B5CF6" strokeWidth="1.5"/>
        <rect x="196" y="36" width="38" height="22" rx="3" fill="#1A0D3A" stroke="#8B5CF6" strokeOpacity="0.4" strokeWidth="1"/>
        <rect x="234" y="36" width="14" height="22" rx="2" fill="#0A0520"/>
        {/* wheels */}
        {[30,62,210,242].map(x => (
          <g key={x}>
            <circle cx={x} cy="84" r="12" fill="#0D0820" stroke="#8B5CF6" strokeWidth="1.5"/>
            <circle cx={x} cy="84" r="6" fill="#1E1040"/>
            <circle cx={x} cy="84" r="2.5" fill="#8B5CF6"/>
          </g>
        ))}
        {/* headlight */}
        <rect x="250" y="62" width="10" height="7" rx="1" fill="#FFE066"/>
        <rect x="250" y="62" width="10" height="7" rx="1" fill="#FFE066" fillOpacity="0.4" style={{filter:"blur(4px)"}}/>
        {/* stripe */}
        <line x1="2" y1="58" x2="190" y2="58" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    id: "reefer",
    name: "Refrigerated (Reefer)",
    type: "Cold Chain",
    capacity: "22 tonnes",
    volume: "82 m³",
    length: "13.6 m",
    desc: "Full temperature range from –25°C to +25°C. Pharma-grade insulation with continuous monitoring and HACCP compliance built in.",
    color: "#22D3EE",
    tags: ["Pharma", "Food", "Frozen", "Dairy"],
    count: 95,
    svg: (
      <svg viewBox="0 0 280 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
        {/* Trailer (solid insulated walls) */}
        <rect x="2" y="22" width="188" height="58" rx="3" fill="#0A1F2E" stroke="#22D3EE" strokeWidth="1.5"/>
        <rect x="2" y="22" width="188" height="5" rx="2" fill="#22D3EE" fillOpacity="0.5"/>
        <rect x="2" y="75" width="188" height="5" fill="#22D3EE" fillOpacity="0.3"/>
        {/* snowflake pattern */}
        {[40,90,140].map((cx) => (
          <g key={cx} opacity="0.25">
            <line x1={cx} y1="40" x2={cx} y2="68" stroke="#22D3EE" strokeWidth="1"/>
            <line x1={cx-10} y1="54" x2={cx+10} y2="54" stroke="#22D3EE" strokeWidth="1"/>
            <line x1={cx-7} y1="47" x2={cx+7} y2="61" stroke="#22D3EE" strokeWidth="1"/>
            <line x1={cx+7} y1="47" x2={cx-7} y2="61" stroke="#22D3EE" strokeWidth="1"/>
          </g>
        ))}
        {/* reefer unit on front */}
        <rect x="178" y="26" width="14" height="30" rx="2" fill="#0E2A36" stroke="#22D3EE" strokeOpacity="0.5" strokeWidth="1"/>
        <line x1="181" y1="30" x2="181" y2="52" stroke="#22D3EE" strokeOpacity="0.3" strokeWidth="0.8"/>
        <line x1="185" y1="30" x2="185" y2="52" stroke="#22D3EE" strokeOpacity="0.3" strokeWidth="0.8"/>
        {/* Cab */}
        <rect x="190" y="30" width="62" height="50" rx="4" fill="#0E2030" stroke="#22D3EE" strokeWidth="1.5"/>
        <rect x="196" y="36" width="38" height="22" rx="3" fill="#071218" stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1"/>
        {/* wheels */}
        {[30,62,210,242].map(x => (
          <g key={x}>
            <circle cx={x} cy="84" r="12" fill="#0D0820" stroke="#22D3EE" strokeWidth="1.5"/>
            <circle cx={x} cy="84" r="6" fill="#071218"/>
            <circle cx={x} cy="84" r="2.5" fill="#22D3EE"/>
          </g>
        ))}
        <rect x="250" y="62" width="10" height="7" rx="1" fill="#CCE8FF"/>
      </svg>
    ),
  },
  {
    id: "flatbed",
    name: "Flatbed / Lowloader",
    type: "Heavy & Oversized",
    capacity: "28 tonnes",
    volume: "Open",
    length: "13.6 – 25 m",
    desc: "No roof, no walls — no problem. Heavy plant, steel coils, wind turbine blades. We handle oversized and abnormal loads with escort if needed.",
    color: "#A855F7",
    tags: ["Steel", "Plant", "Wind Energy", "Oversized"],
    count: 80,
    svg: (
      <svg viewBox="0 0 280 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
        {/* Flatbed deck */}
        <rect x="2" y="60" width="188" height="10" rx="2" fill="#1E1040" stroke="#A855F7" strokeWidth="1.5"/>
        {/* Deck planks */}
        {[20,40,60,80,100,120,140,160].map(x => (
          <line key={x} x1={x} y1="60" x2={x} y2="70" stroke="#A855F7" strokeOpacity="0.2" strokeWidth="0.8"/>
        ))}
        {/* Cargo (crate) on flatbed */}
        <rect x="30" y="36" width="80" height="24" rx="2" fill="#2A1860" stroke="#A855F7" strokeOpacity="0.6" strokeWidth="1"/>
        <line x1="70" y1="36" x2="70" y2="60" stroke="#A855F7" strokeOpacity="0.3" strokeWidth="0.8"/>
        <line x1="30" y1="48" x2="110" y2="48" stroke="#A855F7" strokeOpacity="0.3" strokeWidth="0.8"/>
        {/* Straps */}
        <line x1="50" y1="35" x2="50" y2="70" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1.5"/>
        <line x1="90" y1="35" x2="90" y2="70" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1.5"/>
        {/* Cab */}
        <rect x="190" y="30" width="62" height="50" rx="4" fill="#2D1F5E" stroke="#A855F7" strokeWidth="1.5"/>
        <rect x="196" y="36" width="38" height="22" rx="3" fill="#1A0D3A" stroke="#A855F7" strokeOpacity="0.4" strokeWidth="1"/>
        {/* wheels */}
        {[30,62,210,242].map(x => (
          <g key={x}>
            <circle cx={x} cy="84" r="12" fill="#0D0820" stroke="#A855F7" strokeWidth="1.5"/>
            <circle cx={x} cy="84" r="6" fill="#1E1040"/>
            <circle cx={x} cy="84" r="2.5" fill="#A855F7"/>
          </g>
        ))}
        <rect x="250" y="62" width="10" height="7" rx="1" fill="#FFE066"/>
      </svg>
    ),
  },
  {
    id: "tanker",
    name: "Tanker",
    type: "Bulk Liquid",
    capacity: "26,000 L",
    volume: "26 m³",
    length: "12.5 m",
    desc: "ADR-certified stainless steel tankers for food-grade liquids, chemicals, fuels and bulk powder. Pressurised and non-pressurised options.",
    color: "#06B6D4",
    tags: ["Fuel", "Food Liquids", "Chemicals", "ADR"],
    count: 45,
    svg: (
      <svg viewBox="0 0 280 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
        {/* Tank cylinder */}
        <ellipse cx="97" cy="51" rx="95" ry="28" fill="#0A1F2E" stroke="#06B6D4" strokeWidth="1.5"/>
        {/* tank highlight */}
        <ellipse cx="97" cy="40" rx="80" ry="8" fill="#06B6D4" fillOpacity="0.08"/>
        {/* tank band rings */}
        {[30,65,100,135,165].map(x => (
          <line key={x} x1={x} y1="23" x2={x} y2="79" stroke="#06B6D4" strokeOpacity="0.25" strokeWidth="1.5"/>
        ))}
        {/* Cab */}
        <rect x="190" y="30" width="62" height="50" rx="4" fill="#0E2030" stroke="#06B6D4" strokeWidth="1.5"/>
        <rect x="196" y="36" width="38" height="22" rx="3" fill="#071218" stroke="#06B6D4" strokeOpacity="0.4" strokeWidth="1"/>
        {/* wheels */}
        {[30,62,210,242].map(x => (
          <g key={x}>
            <circle cx={x} cy="84" r="12" fill="#0D0820" stroke="#06B6D4" strokeWidth="1.5"/>
            <circle cx={x} cy="84" r="6" fill="#071218"/>
            <circle cx={x} cy="84" r="2.5" fill="#06B6D4"/>
          </g>
        ))}
        <rect x="250" y="62" width="10" height="7" rx="1" fill="#CCE8FF"/>
        {/* ADR label */}
        <rect x="60" y="44" width="36" height="14" rx="2" fill="#FF6B35" fillOpacity="0.8"/>
        <text x="78" y="54" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">ADR</text>
      </svg>
    ),
  },
];

export default function Fleet() {
  const [active, setActive] = useState(fleet[0].id);
  const current = fleet.find((f) => f.id === active)!;

  return (
    <section id="fleet" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-label">Our Fleet</span>
          </motion.div>
          <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}>
            500+ trucks.{" "}
            <span className="gradient-text">One platform.</span>
          </motion.h2>
          <motion.p className="text-[var(--text-muted)] text-lg max-w-xl mx-auto"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            A modern, GPS-tracked fleet maintained to Euro 6 emission standards.
            The right vehicle for every cargo type.
          </motion.p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {fleet.map((f) => (
            <motion.button
              key={f.id}
              onClick={() => setActive(f.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: active === f.id ? `${f.color}20` : "rgba(19,14,36,0.6)",
                border: `1px solid ${active === f.id ? f.color + "50" : "rgba(139,92,246,0.15)"}`,
                color: active === f.id ? f.color : "var(--text-muted)",
                boxShadow: active === f.id ? `0 0 20px ${f.color}25` : "none",
              }}
            >
              {f.name}
            </motion.button>
          ))}
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl overflow-hidden"
            style={{
              background: "rgba(13,8,28,0.8)",
              border: `1px solid ${current.color}25`,
              boxShadow: `0 0 60px ${current.color}10`,
            }}
          >
            {/* Top accent line */}
            <div className="h-px" style={{ background: `linear-gradient(90deg, transparent, ${current.color}60, transparent)` }} />

            <div className="grid lg:grid-cols-2 gap-0">
              {/* SVG truck illustration */}
              <div className="relative p-10 flex flex-col justify-center">
                <div
                  className="absolute inset-0"
                  style={{ background: `radial-gradient(ellipse at center, ${current.color}08 0%, transparent 70%)` }}
                />
                <div className="relative">
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {current.svg}
                  </motion.div>
                  {/* Ground shadow */}
                  <div className="mt-1 mx-auto w-3/4 h-2 rounded-full"
                    style={{ background: `radial-gradient(ellipse, ${current.color}20, transparent)` }} />
                </div>

                {/* Fleet count badge */}
                <div className="mt-8 flex justify-center">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm"
                    style={{ background: `${current.color}12`, border: `1px solid ${current.color}25` }}>
                    <span className="font-bold text-white">{current.count}</span>
                    <span className="text-[var(--text-muted)]">vehicles in active fleet</span>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-10 border-l border-purple-900/20">
                <div className="flex items-center gap-3 mb-2">
                  <span className="section-label" style={{ color: current.color, borderColor: `${current.color}30`, background: `${current.color}10` }}>
                    {current.type}
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">{current.name}</h3>
                <p className="text-[var(--text-muted)] leading-relaxed mb-8">{current.desc}</p>

                {/* Specs */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { label: "Max Payload", value: current.capacity },
                    { label: "Volume", value: current.volume },
                    { label: "Trailer Length", value: current.length },
                  ].map((spec) => (
                    <div key={spec.label} className="rounded-xl p-4"
                      style={{ background: `${current.color}08`, border: `1px solid ${current.color}15` }}>
                      <div className="text-lg font-bold text-white">{spec.value}</div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">{spec.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {current.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{ background: `${current.color}12`, color: current.color, border: `1px solid ${current.color}25` }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <a href="#contact" className="btn-primary px-6 py-3.5 rounded-xl text-sm inline-flex items-center gap-2">
                  Book this truck type
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
