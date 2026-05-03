"use client";
import { useEffect, useRef } from "react";

export default function VDLHeadline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId: number;
    let tx = 0, ty = 0;
    let cx = 0, cy = 0;

    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth  - 0.5) * 18;
      ty = (e.clientY / window.innerHeight - 0.5) * 10;
    };
    window.addEventListener("mousemove", onMove);

    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      el.style.transform = `translate(${cx}px, ${cy}px)`;
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    // Occasional glitch flash
    const glitchInterval = setInterval(() => {
      if (Math.random() < 0.1) {
        const dx = (Math.random() - 0.5) * 5;
        el.style.textShadow = `
          ${dx}px 0 rgba(200, 60, 80, 0.25),
          ${-dx}px 0 rgba(40, 180, 150, 0.2)
        `;
        el.style.letterSpacing = `${-0.03 + (Math.random() - 0.5) * 0.008}em`;
        setTimeout(() => {
          el.style.textShadow    = "none";
          el.style.letterSpacing = "-0.04em";
        }, 70);
      }
    }, 2200);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      clearInterval(glitchInterval);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="font-display font-bold leading-[0.86] select-none"
      style={{
        fontSize:      "clamp(96px, 17vw, 250px)",
        color:         "transparent",
        WebkitTextStroke: "1px rgba(26, 24, 20, 0.18)",
        letterSpacing: "-0.04em",
        willChange:    "transform",
        transition:    "text-shadow 0.05s, letter-spacing 0.05s",
        opacity:       0,
        animation:     "fade-up 1.4s cubic-bezier(0.16,1,0.3,1) 0.2s forwards",
      }}
    >
      VDL
    </div>
  );
}
