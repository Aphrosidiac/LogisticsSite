"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
    title: "Air Freight",
    desc: "Time-critical shipments delivered globally in 24–72 hours. Expedited customs clearance included.",
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.3)",
    features: ["Express delivery", "Live tracking", "Priority handling"],
    badge: "Fastest",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M3 17l1-5h16l1 5H3zM5 12V7a1 1 0 011-1h12a1 1 0 011 1v5" />
        <circle cx="7" cy="17" r="1" /><circle cx="17" cy="17" r="1" />
      </svg>
    ),
    title: "Road Transport",
    desc: "Nationwide and cross-border trucking with full-load and groupage options for any cargo size.",
    color: "#A855F7",
    glow: "rgba(168,85,247,0.3)",
    features: ["Full & partial loads", "Real-time GPS", "Climate control"],
    badge: "Flexible",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M4 16s.5-1 2-1 2.5 2 4 2 2-1 4-1 2.5 2 4 2" />
        <path d="M2 20h20M6 12l2-8h8l2 8H6zM10 12V8M14 12V8" />
      </svg>
    ),
    title: "Sea Freight",
    desc: "Cost-effective FCL and LCL ocean shipping to major ports worldwide with full documentation.",
    color: "#06B6D4",
    glow: "rgba(6,182,212,0.3)",
    features: ["FCL & LCL options", "Port-to-door", "Consolidation"],
    badge: "Economical",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M12 12v4M10 14h4" />
      </svg>
    ),
    title: "Warehousing",
    desc: "Smart fulfillment centers across 3 continents with automated inventory management and 3PL services.",
    color: "#22D3EE",
    glow: "rgba(34,211,238,0.3)",
    features: ["Climate-controlled", "3PL fulfillment", "Inventory WMS"],
    badge: "Smart",
  },
];

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative group cursor-default"
    >
      <div
        className="relative rounded-2xl p-7 h-full transition-all duration-500"
        style={{
          background: hovered
            ? "rgba(24,24,27,0.95)"
            : "rgba(24,24,27,0.7)",
          border: `1px solid ${hovered ? service.color + "40" : "rgba(139,92,246,0.1)"}`,
          boxShadow: hovered ? `0 20px 60px ${service.glow}, 0 0 0 1px ${service.color}20` : "none",
        }}
      >
        <div className="absolute top-4 right-4">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: `${service.color}18`, color: service.color, border: `1px solid ${service.color}30` }}>
            {service.badge}
          </span>
        </div>

        <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
          style={{ background: `${service.color}15`, color: service.color,
            boxShadow: hovered ? `0 0 20px ${service.color}40` : "none" }}>
          {service.icon}
        </div>

        <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
        <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-5">{service.desc}</p>

        <ul className="space-y-2 mb-6">
          {service.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: service.color }} />
              {f}
            </li>
          ))}
        </ul>

        <motion.a href="#contact"
          className="flex items-center gap-1.5 text-sm font-semibold transition-all duration-200"
          style={{ color: service.color }} whileHover={{ x: 4 }}>
          Learn more
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.a>

        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: [0, 0.3, 0], x: ["-100%", "200%"] }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden"
          >
            <div className="absolute inset-0 skew-x-12"
              style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)", width: "50%" }} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-label">Our Services</span>
          </motion.div>

          <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}>
            Every route.{" "}
            <span className="gradient-text">Every cargo.</span>
          </motion.h2>

          <motion.p className="text-[var(--text-muted)] text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.2 }}>
            From a single parcel to full container loads, we have a tailored
            solution for every logistics challenge.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}
