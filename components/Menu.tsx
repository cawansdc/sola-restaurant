"use client";

import { motion } from "framer-motion";

const dishes = [
  {
    name: "Burrata e Fico",
    description:
      "Hand-pulled burrata from Di Palo's, mission figs, aged balsamic reduction, flor di sale from Trapani.",
    category: "Antipasto",
    gradient:
      "linear-gradient(145deg, #7A2E15 0%, #B54A2A 45%, #7A2E15 80%, #3D1523 100%)",
    lightPos: "30% 35%",
    delay: 0,
    offsetY: 0,
  },
  {
    name: "Agnello delle Dolomiti",
    description:
      "Slow-roasted Colorado rack, rosemary jus from pan drippings, pickled spring ramps, stone-ground polenta.",
    category: "Secondo",
    gradient:
      "linear-gradient(145deg, #3D1523 0%, #7A2E15 40%, #5A1C2E 75%, #200A12 100%)",
    lightPos: "60% 25%",
    delay: 0.14,
    offsetY: 48,
  },
  {
    name: "Tartufo Nero e Riso",
    description:
      "Carnaroli risotto, black truffle shaved tableside, Parmigiano Reggiano 36 mesi, grated lemon zest.",
    category: "Primo",
    gradient:
      "linear-gradient(145deg, #200A12 0%, #4A1528 38%, #7A2E15 68%, #200A12 100%)",
    lightPos: "40% 55%",
    delay: 0.28,
    offsetY: 0,
  },
];

export default function Menu() {
  return (
    <section
      id="menu"
      className="py-36 px-6 md:px-16 lg:px-24"
      style={{
        background:
          "linear-gradient(180deg, #1A0D08 0%, #3D1523 45%, #1A0D08 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.1, ease: [0.25, 1, 0.35, 1] }}
          className="mb-24"
        >
          <p className="font-body text-[11px] tracking-[0.45em] text-gold uppercase mb-5">
            Tonight&rsquo;s Selection
          </p>
          <h2
            className="font-display text-[clamp(2.8rem,6vw,5.5rem)] text-cream leading-[1.05]"
            style={{ fontStyle: "italic", fontWeight: 300 }}
          >
            From the Garden,
            <br />
            to the Table.
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 items-start">
          {dishes.map((dish, idx) => (
            <motion.article
              key={dish.name}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 1,
                delay: dish.delay,
                ease: [0.25, 1, 0.35, 1],
              }}
              whileHover="cardHover"
              style={{ marginTop: `${dish.offsetY}px` }}
            >
              {/* Image card */}
              <motion.div
                className="w-full relative overflow-hidden mb-7"
                style={{
                  minHeight: "65vh",
                  background: dish.gradient,
                  backgroundSize: "250% 250%",
                  animation: `gradientBreath ${15 + idx * 4}s ease infinite`,
                }}
                variants={{ cardHover: { filter: "brightness(1.15)" } }}
                transition={{ duration: 0.4 }}
              >
                {/* Shimmer sweep */}
                <div
                  className="absolute top-0 bottom-0 left-0 w-1/3 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.055) 50%, transparent 100%)",
                    animation: "shimmerSweep 4s ease-in-out infinite",
                    animationDelay: `${idx * 1.3}s`,
                  }}
                />

                {/* Candlelight glow */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(ellipse at ${dish.lightPos}, rgba(200,169,110,0.22) 0%, transparent 55%)`,
                  }}
                />

                {/* Bottom shadow */}
                <div
                  className="absolute inset-x-0 bottom-0 h-20"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(20,8,4,0.6), transparent)",
                  }}
                />

                {/* Card number */}
                <div className="absolute top-5 right-5 font-body text-[9px] tracking-[0.35em] text-gold/60">
                  {String(idx + 1).padStart(2, "0")}
                </div>

                {/* Category label */}
                <div className="absolute bottom-5 left-5">
                  <span className="font-body text-gold/55 text-[9px] tracking-[0.42em] uppercase">
                    {dish.category}
                  </span>
                </div>

                {/* Gold bottom border — wipes left→right on hover */}
                <motion.div
                  className="absolute inset-x-0 bottom-0 bg-gold origin-left"
                  style={{ height: 1 }}
                  initial={{ scaleX: 0 }}
                  variants={{ cardHover: { scaleX: 1 } }}
                  transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
                />
              </motion.div>

              {/* Dish info */}
              <div>
                <div className="w-6 h-px bg-gold mb-4" />
                <h3
                  className="font-display text-[clamp(2rem,3vw,2.8rem)] text-cream mb-3 leading-tight"
                  style={{ fontStyle: "italic" }}
                >
                  {dish.name}
                </h3>
                <p className="font-body text-cream/45 text-[0.85rem] leading-[1.75] font-light">
                  {dish.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 text-center font-body text-cream/25 text-[10px] tracking-[0.32em] uppercase"
        >
          Menu changes daily &middot; Dietary accommodations by prior arrangement
        </motion.p>
      </div>
    </section>
  );
}
