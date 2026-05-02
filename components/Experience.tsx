"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const s1 = useRef<HTMLDivElement>(null);
  const s2 = useRef<HTMLDivElement>(null);
  const s3 = useRef<HTMLDivElement>(null);
  const s1sub = useRef<HTMLParagraphElement>(null);
  const s2sub = useRef<HTMLParagraphElement>(null);
  const s3sub = useRef<HTMLParagraphElement>(null);
  const dot1 = useRef<HTMLDivElement>(null);
  const dot2 = useRef<HTMLDivElement>(null);
  const dot3 = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set([s2.current, s3.current], { opacity: 0, scale: 0.88 });
      gsap.set([s2sub.current, s3sub.current], { opacity: 0, y: 20 });

      const holdDummy = { val: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=280vh",
          pin: true,
          scrub: 0.5,
          pinSpacing: true,
        },
      });

      // Hold s1 (0 → 4)
      // Transition s1 → s2 (4 → 5)
      tl.to(s1.current, { opacity: 0, scale: 1.12, duration: 1 }, 4)
        .to(s1sub.current, { opacity: 0, y: 20, duration: 0.8 }, 4)
        .to(s2.current, { opacity: 1, scale: 1, duration: 1 }, 4)
        .to(s2sub.current, { opacity: 1, y: 0, duration: 0.8 }, 4.15)
        .to(dot1.current, { backgroundColor: "rgba(200,169,110,0.2)", duration: 0.5 }, 4)
        .to(dot2.current, { backgroundColor: "rgba(200,169,110,1)", duration: 0.5 }, 4)

        // Hold s2 (5 → 9)
        // Transition s2 → s3 (9 → 10)
        .to(s2.current, { opacity: 0, scale: 1.12, duration: 1 }, 9)
        .to(s2sub.current, { opacity: 0, y: 20, duration: 0.8 }, 9)
        .to(s3.current, { opacity: 1, scale: 1, duration: 1 }, 9)
        .to(s3sub.current, { opacity: 1, y: 0, duration: 0.8 }, 9.15)
        .to(dot2.current, { backgroundColor: "rgba(200,169,110,0.2)", duration: 0.5 }, 9)
        .to(dot3.current, { backgroundColor: "rgba(200,169,110,1)", duration: 0.5 }, 9)

        // Hold s3 (10 → 14) — extend timeline duration
        .to(holdDummy, { val: 1, duration: 0.01 }, 13.99);
    },
    { scope: sectionRef }
  );

  const subStyle: React.CSSProperties = {
    fontFamily: "var(--font-jost)",
    fontSize: "0.7rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "rgba(200,169,110,0.45)",
    fontWeight: 300,
    marginTop: "1.5rem",
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative min-h-[100dvh] overflow-hidden"
      style={{ background: "#200A12" }}
    >
      {/* Subtle ruled lines texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.04,
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 68px, rgba(200,169,110,1) 68px, rgba(200,169,110,1) 69px)",
        }}
      />

      {/* Gold vertical accent */}
      <div
        className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2"
        style={{ opacity: 0.25 }}
      >
        <div className="w-px h-24 bg-gradient-to-b from-transparent via-gold to-transparent" />
      </div>

      {/* Progress dots */}
      <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 flex flex-col gap-3">
        <div
          ref={dot1}
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: "rgba(200,169,110,1)" }}
        />
        <div
          ref={dot2}
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: "rgba(200,169,110,0.2)" }}
        />
        <div
          ref={dot3}
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: "rgba(200,169,110,0.2)" }}
        />
      </div>

      {/* Statement 1 */}
      <div
        ref={s1}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p className="font-body text-gold text-[10px] tracking-[0.45em] uppercase mb-7">
          01
        </p>
        <h2
          className="font-display text-[clamp(3.5rem,10vw,8rem)] text-cream leading-[0.92]"
          style={{ fontStyle: "italic", fontWeight: 300 }}
        >
          Twelve seats.
        </h2>
        <p ref={s1sub} style={subStyle}>
          A room built for conversation, not capacity.
        </p>
      </div>

      {/* Statement 2 */}
      <div
        ref={s2}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p className="font-body text-gold text-[10px] tracking-[0.45em] uppercase mb-7">
          02
        </p>
        <h2
          className="font-display text-[clamp(2.8rem,8vw,6.5rem)] text-cream leading-[0.95]"
          style={{ fontStyle: "italic", fontWeight: 300 }}
        >
          One sitting
          <br />
          per evening.
        </h2>
        <p ref={s2sub} style={subStyle}>
          Every detail arranged for a single evening.
        </p>
      </div>

      {/* Statement 3 */}
      <div
        ref={s3}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p className="font-body text-gold text-[10px] tracking-[0.45em] uppercase mb-7">
          03
        </p>
        <h2
          className="font-display text-[clamp(3rem,9vw,7.5rem)] text-cream leading-[0.92]"
          style={{ fontStyle: "italic", fontWeight: 300 }}
        >
          No substitutions.
        </h2>
        <p ref={s3sub} style={subStyle}>
          The menu is the experience. Trust it.
        </p>
      </div>
    </section>
  );
}
