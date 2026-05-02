"use client";

import { motion } from "framer-motion";

export default function Story() {
  return (
    <section className="py-36 px-6 md:px-16 lg:px-24 bg-charcoal" id="story">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-28 items-center">
        {/* Left: Pull quote */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.3, ease: [0.25, 1, 0.35, 1] }}
          className="relative"
        >
          {/* Warm radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 130% 90% at 30% 50%, rgba(192,95,60,0.08) 0%, transparent 70%)",
            }}
          />

          <div className="w-8 h-px bg-gold mb-10" />
          <blockquote
            className="font-display text-[clamp(3rem,5.5vw,5rem)] leading-[1.15] text-cream"
            style={{
              fontStyle: "italic",
              fontWeight: 300,
              borderLeft: "2px solid rgba(200,169,110,0.4)",
              paddingLeft: "1.5rem",
            }}
          >
            &ldquo;We don&rsquo;t write the menu until the market closes.&rdquo;
          </blockquote>
          <div className="mt-10 flex items-center gap-4">
            <div className="w-5 h-px bg-gold/50" />
            <p className="font-body text-gold text-[11px] tracking-[0.32em] uppercase">
              Chef Matteo Conti
            </p>
          </div>
        </motion.div>

        {/* Right: Body text */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.3, delay: 0.18, ease: [0.25, 1, 0.35, 1] }}
          className="space-y-7"
        >
          <p className="font-body text-cream/65 text-[1.05rem] leading-[1.85] font-light">
            Every morning, before the city finds its rhythm, Matteo walks the
            Union Square Greenmarket. He speaks to the farmers he has known for
            years. He touches the soil still clinging to roots, smells the cut
            of herbs, holds a tomato to the light. He does not bring a list.
          </p>
          <p className="font-body text-cream/65 text-[1.05rem] leading-[1.85] font-light">
            SOLA was born from a single conviction: the finest ingredients,
            handled with restraint and offered in season, need nothing more than
            honest technique and attentive hands. We seat twelve. We sit once.
            The menu changes nightly, and nothing is ever repeated.
          </p>
          <p className="font-body text-cream/65 text-[1.05rem] leading-[1.85] font-light">
            This is not about rarity for its own sake. It is about the belief
            that a meal — like a conversation — should only happen once.
          </p>

          <div className="pt-3">
            <div className="w-7 h-px bg-gold/50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
