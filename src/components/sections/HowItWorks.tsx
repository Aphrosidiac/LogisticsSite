"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Request a Quote",
    desc: "Fill in your shipment details and get an instant, transparent quote — no hidden fees.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: "#8B5CF6",
  },
  {
    number: "02",
    title: "Cargo Pickup",
    desc: "Our team collects your shipment from your door on your schedule, anywhere in 60+ countries.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3m-4 9l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
    color: "#A855F7",
  },
  {
    number: "03",
    title: "Real-Time Tracking",
    desc: "Track your shipment at every milestone with live updates, notifications and our mobile app.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: "#06B6D4",
  },
  {
    number: "04",
    title: "Delivered & Confirmed",
    desc: "Your cargo is delivered safely. Digital proof of delivery and automated invoice — all paperless.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "#22D3EE",
  },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A061A]/60 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-label">The Process</span>
          </motion.div>

          <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1 }}>
            Simple. Fast.{" "}
            <span className="gradient-text">Reliable.</span>
          </motion.h2>
        </div>

        <div ref={ref} className="relative">
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px">
            <div className="absolute inset-0 bg-purple-900/40" />
            <motion.div
              className="absolute inset-0 origin-left"
              style={{ background: "linear-gradient(90deg, #8B5CF6, #22D3EE)", scaleX: inView ? 1 : 0 }}
              transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="relative mb-6">
                  <motion.div
                    className="w-14 h-14 rounded-full flex items-center justify-center relative z-10 transition-all duration-300"
                    style={{ background: `${step.color}18`, border: `1px solid ${step.color}40`, color: step.color }}
                    whileHover={{ scale: 1.1, boxShadow: `0 0 30px ${step.color}60` }}
                  >
                    {step.icon}
                  </motion.div>
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `1px solid ${step.color}30` }}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                  />
                </div>

                <div className="text-5xl font-black mb-3 leading-none"
                  style={{ WebkitTextStroke: `1px ${step.color}40`, color: "transparent" }}>
                  {step.number}
                </div>

                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 relative rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.1) 100%)",
            border: "1px solid rgba(139,92,246,0.2)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 to-cyan-900/5" />
          <div className="relative px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Ready to ship your first cargo?</h3>
              <p className="text-[var(--text-muted)]">Get a quote in under 60 seconds. No commitment required.</p>
            </div>
            <a href="#contact" className="btn-primary px-8 py-4 rounded-2xl text-base whitespace-nowrap flex-shrink-0">
              Start Now →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
