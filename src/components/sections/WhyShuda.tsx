"use client";

import { motion } from "framer-motion";

const bentoItems = [
  {
    id: "main",
    title: "AI-Powered Route Optimization",
    desc: "Our proprietary engine calculates the fastest, most cost-effective routes in real time, saving you up to 35% on logistics costs.",
    icon: "🤖",
    span: "lg:col-span-2 lg:row-span-2",
    gradient: "from-purple-900/40 to-violet-900/20",
    accentColor: "#8B5CF6",
    size: "large",
  },
  {
    id: "track",
    title: "Live GPS Tracking",
    desc: "Know where your shipment is at any second. Real-time updates, ETA alerts, and geo-fencing.",
    icon: "📡",
    span: "lg:col-span-1",
    gradient: "from-cyan-900/30 to-blue-900/20",
    accentColor: "#22D3EE",
    size: "medium",
  },
  {
    id: "secure",
    title: "Insured Cargo",
    desc: "Every shipment fully insured up to $500K. Zero paperwork stress.",
    icon: "🔒",
    span: "lg:col-span-1",
    gradient: "from-purple-900/30 to-pink-900/20",
    accentColor: "#A855F7",
    size: "medium",
  },
  {
    id: "support",
    title: "24/7 Expert Support",
    desc: "Dedicated account managers, not bots.",
    icon: "🎧",
    span: "lg:col-span-1",
    gradient: "from-violet-900/30 to-purple-900/20",
    accentColor: "#7C3AED",
    size: "small",
  },
  {
    id: "customs",
    title: "Customs Clearance",
    desc: "In-house customs brokers for 60+ countries.",
    icon: "🛂",
    span: "lg:col-span-1",
    gradient: "from-cyan-900/20 to-teal-900/20",
    accentColor: "#06B6D4",
    size: "small",
  },
  {
    id: "eco",
    title: "Carbon-Neutral Options",
    desc: "Green logistics. Offset your shipment's carbon footprint with one click.",
    icon: "🌿",
    span: "lg:col-span-1",
    gradient: "from-emerald-900/20 to-teal-900/20",
    accentColor: "#10B981",
    size: "small",
  },
];

function BentoCard({ item, index }: { item: (typeof bentoItems)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`relative rounded-2xl overflow-hidden group cursor-default ${item.span}`}
      style={{
        background: "rgba(24,24,27,0.8)",
        border: "1px solid rgba(139,92,246,0.12)",
      }}
    >
      {/* Gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-60`} />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ boxShadow: `inset 0 0 40px ${item.accentColor}12` }}
      />

      {/* Border glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: `0 0 30px ${item.accentColor}20, inset 0 0 30px ${item.accentColor}08` }}
      />

      <div className={`relative z-10 flex flex-col ${item.size === "large" ? "p-8 h-full min-h-[280px]" : item.size === "medium" ? "p-6 h-full min-h-[140px]" : "p-6 h-full min-h-[120px]"}`}>
        <div className="flex items-start gap-4 mb-auto">
          <motion.span
            className="text-3xl"
            whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.4 }}
          >
            {item.icon}
          </motion.span>

          <div>
            <h3
              className={`font-bold text-white mb-2 leading-tight ${
                item.size === "large" ? "text-2xl md:text-3xl" : "text-base"
              }`}
            >
              {item.title}
            </h3>
            <p className={`text-[var(--text-muted)] leading-relaxed ${item.size === "large" ? "text-base" : "text-sm"}`}>
              {item.desc}
            </p>
          </div>
        </div>

        {item.size === "large" && (
          <div className="mt-6 flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="h-1 rounded-full"
                  style={{ background: item.accentColor, width: 8 + i * 6 }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                />
              ))}
            </div>
            <span className="text-xs text-[var(--text-muted)]">Avg 35% cost reduction</span>
          </div>
        )}
      </div>

      {/* Corner accent */}
      <div
        className="absolute bottom-0 right-0 w-20 h-20 rounded-tl-3xl opacity-10"
        style={{ background: item.accentColor }}
      />
    </motion.div>
  );
}

export default function WhyShuda() {
  return (
    <section id="why-shuda" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-50" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Why Choose Us</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Built different.{" "}
            <span className="gradient-text">Built better.</span>
          </motion.h2>

          <motion.p
            className="text-[var(--text-muted)] text-lg max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            We don&apos;t just move cargo. We move businesses forward with technology
            that other logistics companies haven&apos;t built yet.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-min">
          {bentoItems.map((item, i) => (
            <BentoCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
