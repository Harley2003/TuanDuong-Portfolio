"use client";

import { motion } from "framer-motion";

const PARTICLES = [
  { left: "12%", top: "22%", duration: 4.2, delay: 0 },
  { left: "28%", top: "68%", duration: 4.8, delay: 0.6 },
  { left: "48%", top: "32%", duration: 3.9, delay: 1.1 },
  { left: "66%", top: "74%", duration: 4.5, delay: 0.3 },
  { left: "82%", top: "28%", duration: 4.1, delay: 1.5 },
  { left: "90%", top: "62%", duration: 4.7, delay: 0.9 },
];

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Static radial glows instead of continuously animated blur-3xl orbs */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      <div
        className="absolute w-96 h-96 rounded-full opacity-60"
        style={{
          top: "8%",
          left: "8%",
          background:
            "radial-gradient(circle, rgba(168,85,247,0.18) 0%, rgba(168,85,247,0) 70%)",
        }}
      />
      <div
        className="absolute w-80 h-80 rounded-full opacity-60"
        style={{
          bottom: "10%",
          right: "10%",
          background:
            "radial-gradient(circle, rgba(236,72,153,0.16) 0%, rgba(236,72,153,0) 70%)",
        }}
      />

      {/* Lightweight deterministic particles */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary/30 rounded-full will-change-transform"
          animate={{ y: [0, -60, 0], opacity: [0, 0.9, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ left: p.left, top: p.top }}
        />
      ))}
    </div>
  );
}
