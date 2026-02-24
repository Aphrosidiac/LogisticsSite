"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 10000, suffix: "+", label: "Deliveries Made", icon: "📦" },
  { value: 60,    suffix: "+", label: "Countries Served", icon: "🌍" },
  { value: 99,    suffix: ".8%", label: "On-Time Rate",  icon: "⚡" },
  { value: 15,    suffix: " Yrs", label: "In Business",  icon: "🏆" },
];

export default function StatsBar() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute inset-0 bg-[var(--bg-secondary)]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-purple-500/10 rounded-2xl overflow-hidden">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative bg-[var(--bg-secondary)] p-8 flex flex-col items-center text-center group hover:bg-[#1C1C1F] transition-colors duration-300"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at center, rgba(139,92,246,0.06) 0%, transparent 70%)" }} />

              <span className="text-3xl mb-3">{stat.icon}</span>

              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={2200} />
              </div>

              <p className="text-sm text-[var(--text-muted)] font-medium tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
