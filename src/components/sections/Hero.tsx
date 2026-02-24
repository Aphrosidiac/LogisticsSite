"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import MagneticButton from "@/components/ui/MagneticButton";

const GlobeCanvas = dynamic(() => import("@/components/ui/GlobeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full aspect-square flex items-center justify-center">
      <div className="w-16 h-16 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
    </div>
  ),
});

const HEADLINE_WORDS = ["Move", "the", "World", "Forward."];

function FloatingParticle({ delay, size }: { delay: number; size: number }) {
  const [pos] = useState({
    x: Math.random() * 100,
    y: Math.random() * 100,
  });
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        width: size,
        height: size,
        background: "rgba(139,92,246,0.4)",
        boxShadow: `0 0 ${size * 2}px rgba(139,92,246,0.3)`,
      }}
      animate={{ y: [0, -30, 0], opacity: [0, 0.8, 0], scale: [0, 1, 0] }}
      transition={{
        duration: 4 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 160]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const particles = Array.from({ length: 8 }, (_, i) => ({
    delay: i * 0.6,
    size: 1.5 + Math.random() * 2,
  }));

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden grid-pattern"
    >
      <div className="noise-overlay" />

      {/* Ambient blobs — very subtle, just enough to add depth */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 65%)" }}
        />
        <div
          className="absolute -bottom-40 -right-20 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 65%)" }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <FloatingParticle key={i} delay={p.delay} size={p.size} />
        ))}
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28 pb-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="section-label">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Now operating in 60+ countries
              </span>
            </motion.div>

            <h1 className="text-6xl md:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight">
              {HEADLINE_WORDS.map((word, i) => (
                <motion.span
                  key={word}
                  className={`inline-block mr-4 ${
                    i === 2 ? "gradient-text text-glow" : "text-white"
                  }`}
                  initial={{ opacity: 0, y: 60, rotateX: -30 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.3 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              className="text-lg md:text-xl text-[var(--text-muted)] max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75 }}
            >
              Precision-engineered logistics for businesses that can&#39;t afford
              delays. Air, sea, road and warehousing — all in one intelligent
              platform.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <MagneticButton
                href="#contact"
                className="btn-primary px-7 py-4 text-base rounded-2xl flex items-center gap-2"
              >
                Get a Quote
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </MagneticButton>
              <MagneticButton
                href="#how-it-works"
                className="btn-ghost px-7 py-4 text-base rounded-2xl flex items-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                See How It Works
              </MagneticButton>
            </motion.div>

            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <div className="flex -space-x-2">
                {["#7C3AED", "#A855F7", "#06B6D4", "#22D3EE", "#8B5CF6"].map((color, i) => (
                  <div key={i}
                    className="w-8 h-8 rounded-full border-2 border-[var(--bg-primary)] flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: color }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Trusted by <span className="text-white font-medium">10,000+</span> businesses
                </p>
              </div>
            </motion.div>
          </div>

          {/* Globe */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[105%] h-[105%] rounded-full border border-purple-500/10 animate-spin-slow" />
              <div className="absolute w-[115%] h-[115%] rounded-full border border-cyan-500/5"
                style={{ animation: "spin-slow 35s linear infinite reverse" }} />
            </div>

            <div className="absolute w-[80%] h-[80%] rounded-full animate-pulse-glow"
              style={{ background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)" }} />

            <motion.div
              className="absolute w-3 h-3 rounded-full bg-cyan-400 shadow-lg"
              style={{ boxShadow: "0 0 12px #22D3EE" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              transformTemplate={({ rotate }) =>
                `rotate(${rotate}) translateX(${260}px) rotate(-${rotate})`
              }
            />

            <GlobeCanvas />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-xs text-[var(--text-muted)] tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-purple-500/40 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-purple-400" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
