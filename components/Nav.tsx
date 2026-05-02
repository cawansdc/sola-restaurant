"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex items-center justify-between"
      animate={{
        backgroundColor: scrolled ? "rgba(26, 13, 8, 0.88)" : "rgba(0,0,0,0)",
      }}
      style={{
        backdropFilter: scrolled ? "blur(14px)" : "blur(0px)",
      }}
      transition={{ duration: 0.4 }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="font-display text-sm tracking-[0.45em] text-cream uppercase italic select-none"
      >
        Sola
      </motion.span>
      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.85 }}
        href="#reservations"
        className="font-body text-[11px] tracking-[0.22em] text-gold uppercase border border-gold/30 hover:border-gold hover:text-cream px-5 py-2.5 transition-all duration-300"
      >
        Reserve
      </motion.a>
    </motion.nav>
  );
}
