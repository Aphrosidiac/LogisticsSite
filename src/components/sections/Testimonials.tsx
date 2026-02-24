"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Head of Supply Chain",
    company: "Nexagen Corp",
    avatar: "SC",
    color: "#8B5CF6",
    text: "They cut our cross-border delivery time in half. The live tracking is a game changer — our customers love the transparency.",
    rating: 5,
  },
  {
    name: "Marcus Okafor",
    role: "Operations Director",
    company: "Volta Industries",
    avatar: "MO",
    color: "#A855F7",
    text: "We moved our entire 3PL here 18 months ago. Best decision we made. The AI routing alone saved us $240K last year.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Founder & CEO",
    company: "Bloom Cosmetics",
    avatar: "PN",
    color: "#06B6D4",
    text: "As a fast-growing D2C brand, we needed a partner that could scale with us. They handled our Black Friday volume with zero hiccups.",
    rating: 5,
  },
  {
    name: "Tobias Müller",
    role: "Logistics Manager",
    company: "AutoParts GmbH",
    avatar: "TM",
    color: "#22D3EE",
    text: "Customs clearance used to be our biggest nightmare. They handle it all in-house. We haven't had a delayed clearance in 14 months.",
    rating: 5,
  },
  {
    name: "Amara Diallo",
    role: "VP Procurement",
    company: "Tropic Goods",
    avatar: "AD",
    color: "#7C3AED",
    text: "The dedicated account manager feels like they're part of our team. 24/7 support actually means 24/7 — we tested at 3am once.",
    rating: 5,
  },
  {
    name: "James Whitfield",
    role: "E-Commerce Director",
    company: "Halo Brands",
    avatar: "JW",
    color: "#C084FC",
    text: "Switching was the easiest decision we made this year. The platform is beautiful, intuitive, and most importantly — it works.",
    rating: 5,
  },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div
      className="flex-none w-[340px] md:w-[380px] rounded-2xl p-6 mx-3 group hover:-translate-y-1 transition-transform duration-300"
      style={{
        background: "rgba(24,24,27,0.8)",
        border: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(t.rating)].map((_, i) => (
          <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Text */}
      <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-6">
        &ldquo;{t.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}
        >
          {t.avatar}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{t.name}</div>
          <div className="text-xs text-[var(--text-muted)]">
            {t.role} · {t.company}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative py-28 overflow-hidden">
      {/* Gradient fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, var(--bg-primary) 0%, transparent 100%)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(-90deg, var(--bg-primary) 0%, transparent 100%)" }} />

      {/* Ambient */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 mb-14">
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Testimonials</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Loved by{" "}
            <span className="gradient-text">10,000+ businesses.</span>
          </motion.h2>
        </div>
      </div>

      {/* Marquee rows */}
      <div className="space-y-4">
        {/* Row 1 — left to right */}
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee">
            {doubled.map((t, i) => (
              <TestimonialCard key={`r1-${i}`} t={t} />
            ))}
          </div>
        </div>

        {/* Row 2 — right to left */}
        <div className="flex overflow-hidden">
          <div
            className="flex"
            style={{ animation: "marquee 28s linear infinite reverse" }}
          >
            {[...doubled].reverse().map((t, i) => (
              <TestimonialCard key={`r2-${i}`} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
