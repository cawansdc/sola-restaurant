"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CursorFollower() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      x: -100,
      y: -100,
      width: 6,
      height: 6,
      backgroundColor: "rgba(200,169,110,1)",
      borderStyle: "solid",
      borderWidth: 0,
      borderColor: "rgba(200,169,110,0)",
      borderRadius: "50%",
    });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.08, ease: "none" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.08, ease: "none" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onEnter = () => {
      gsap.to(cursor, {
        width: 20,
        height: 20,
        backgroundColor: "rgba(0,0,0,0)",
        borderWidth: 1.5,
        borderColor: "rgba(200,169,110,1)",
        duration: 0.25,
        ease: "power2.out",
      });
    };

    const onLeave = () => {
      gsap.to(cursor, {
        width: 6,
        height: 6,
        backgroundColor: "rgba(200,169,110,1)",
        borderWidth: 0,
        borderColor: "rgba(200,169,110,0)",
        duration: 0.25,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMove);

    const targets = document.querySelectorAll("a, button");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="cursor-follower fixed pointer-events-none z-[9998]"
    />
  );
}
