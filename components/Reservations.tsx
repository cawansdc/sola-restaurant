"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Reservations() {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section
      id="reservations"
      className="min-h-[100dvh] flex items-center justify-center py-24 px-6"
      style={{
        background:
          "linear-gradient(180deg, #1A0D08 0%, #160508 50%, #1A0D08 100%)",
      }}
    >
      <div className="w-full max-w-md mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.1, ease: [0.25, 1, 0.35, 1] }}
          className="mb-16 text-center"
        >
          <p className="font-body text-[10px] tracking-[0.45em] text-gold uppercase mb-5">
            Manhattan
          </p>
          {/* Gold rule above headline */}
          <div className="w-8 h-px bg-gold mx-auto mb-7" />
          <h2
            className="font-display text-[clamp(2.8rem,7vw,5.5rem)] text-cream leading-[0.95] mb-7"
            style={{ fontStyle: "italic", fontWeight: 300 }}
          >
            Reserve Your
            <br />
            Evening.
          </h2>
          <div className="w-8 h-px bg-gold mx-auto" />
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
              className="text-center py-12"
            >
              <div className="w-12 h-px bg-gold mx-auto mb-10" />
              <p
                className="font-display text-3xl text-cream mb-5"
                style={{ fontStyle: "italic", fontWeight: 300 }}
              >
                Your evening is awaited.
              </p>
              <p className="font-body text-sm tracking-wide font-light leading-relaxed" style={{ color: "rgba(242,232,208,0.4)" }}>
                We&rsquo;ll confirm your reservation by email within 24 hours.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.25, 1, 0.35, 1] }}
              onSubmit={handleSubmit}
              className="space-y-9"
            >
              {/* Name */}
              <div className="space-y-2">
                <label
                  htmlFor="res-name"
                  className="font-body text-[10px] tracking-[0.28em] uppercase block"
                  style={{ color: "rgba(242,232,208,0.4)" }}
                >
                  Full Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-gold/25 focus:border-gold/70 py-3 text-cream font-body font-light text-base outline-none transition-colors duration-300 placeholder:text-cream/40"
                  style={{ fontSize: "1rem" }}
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="res-email"
                  className="font-body text-[10px] tracking-[0.28em] uppercase block"
                  style={{ color: "rgba(242,232,208,0.4)" }}
                >
                  Email
                </label>
                <input
                  id="res-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-gold/25 focus:border-gold/70 py-3 text-cream font-body font-light text-base outline-none transition-colors duration-300 placeholder:text-cream/40"
                  style={{ fontSize: "1rem" }}
                />
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label
                  htmlFor="res-date"
                  className="font-body text-[10px] tracking-[0.28em] uppercase block"
                  style={{ color: "rgba(242,232,208,0.4)" }}
                >
                  Select a Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  min={today}
                  className="w-full bg-transparent border-b border-gold/25 focus:border-gold/70 py-3 text-cream font-body font-light text-base outline-none transition-colors duration-300 [color-scheme:dark]"
                  style={{ fontSize: "1rem" }}
                />
              </div>

              {/* Party size */}
              <div className="space-y-2">
                <p
                  id="guests-label"
                  className="font-body text-[10px] tracking-[0.28em] uppercase"
                  style={{ color: "rgba(242,232,208,0.4)" }}
                >
                  Number of Guests
                </p>
                <div
                  className="flex items-center gap-5 py-3 border-b border-gold/25"
                  role="group"
                  aria-labelledby="guests-label"
                >
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-8 h-8 border border-gold/30 hover:border-gold text-gold hover:text-cream transition-all duration-200 text-lg flex items-center justify-center active:scale-95"
                    aria-label="Decrease guests"
                  >
                    &minus;
                  </button>
                  <span
                    className="font-display text-4xl text-cream w-10 text-center"
                    style={{ fontStyle: "italic", fontWeight: 300 }}
                  >
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(12, g + 1))}
                    className="w-8 h-8 border border-gold/30 hover:border-gold text-gold hover:text-cream transition-all duration-200 text-lg flex items-center justify-center active:scale-95"
                    aria-label="Increase guests"
                  >
                    +
                  </button>
                  <span
                    className="font-body text-[11px] tracking-wider font-light ml-1"
                    style={{ color: "rgba(242,232,208,0.25)" }}
                  >
                    {guests === 1 ? "guest" : "guests"} &middot; max&nbsp;12
                  </span>
                </div>
              </div>

              {/* Submit — left-to-right wipe fill on hover */}
              <div className="pt-4">
                <motion.button
                  type="submit"
                  className="relative w-full py-4 border border-gold/40 font-body text-[11px] tracking-[0.3em] uppercase overflow-hidden"
                  whileHover="hovered"
                  animate="idle"
                >
                  <motion.span
                    className="absolute inset-0"
                    style={{
                      background: "rgba(201,153,58,0.15)",
                      transformOrigin: "left",
                    }}
                    variants={{
                      idle: { scaleX: 0 },
                      hovered: { scaleX: 1 },
                    }}
                    transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
                  />
                  <motion.span
                    className="relative"
                    variants={{
                      idle: { color: "#C8A96E" },
                      hovered: { color: "#F2E8D0" },
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    Request Reservation
                  </motion.span>
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
