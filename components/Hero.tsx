"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Breathing gradient — 8s, deep contrast */}
      <motion.div
        className="absolute inset-0"
        style={{
          y: bgY,
          background:
            "linear-gradient(135deg, #0D0407 0%, #7A2E15 18%, #B54A2A 40%, #8B3520 62%, #3D1523 82%, #0D0407 100%)",
          backgroundSize: "300% 300%",
          animation: "gradientBreath 8s ease infinite",
        }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at center, transparent 30%, rgba(13, 4, 7, 0.8) 100%)",
        }}
      />

      {/* Bottom fade into next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{
          background: "linear-gradient(to bottom, transparent, #1A0D08)",
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
          className="font-body text-[11px] tracking-[0.45em] text-gold uppercase mb-10"
        >
          Manhattan · Est. 2019
        </motion.p>

        <h1
          className="font-display text-[clamp(3.5rem,10vw,8.5rem)] text-cream leading-[0.9] tracking-tight mb-10"
          style={{ fontStyle: "italic", fontWeight: 300 }}
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.55, ease: [0.25, 1, 0.35, 1] }}
          >
            Where the Season
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.95, ease: [0.25, 1, 0.35, 1] }}
          >
            Speaks.
          </motion.span>
        </h1>

        {/* Gold rule draws left→right after headline lands */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 2.3, ease: [0.33, 1, 0.68, 1] }}
          className="w-14 h-px bg-gold mx-auto mb-10 origin-left"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4, ease: [0.33, 1, 0.68, 1] }}
          className="font-body text-[13px] md:text-sm tracking-[0.18em] uppercase font-light"
          style={{ color: "rgba(242,232,208,0.55)" }}
        >
          A single menu.&nbsp;&nbsp;Sourced daily.&nbsp;&nbsp;Manhattan.
        </motion.p>
      </motion.div>

      {/* Scroll indicator — grows down then pulses */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
      >
        <motion.div
          className="scroll-line-pulse mx-auto bg-gold"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, delay: 2.3, ease: [0.33, 1, 0.68, 1] }}
          style={{
            width: 2,
            height: 48,
            transformOrigin: "top center",
          }}
        />
      </motion.div>
    </section>
  );
}
