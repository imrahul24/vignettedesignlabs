"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef   = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const lhRef    = useRef<HTMLDivElement>(null);
  const lvRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = 0, my = 0, tx = 0, ty = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = mx + "px";
        dotRef.current.style.top  = my + "px";
      }
      if (lhRef.current) lhRef.current.style.top  = my + "px";
      if (lvRef.current) lvRef.current.style.left = mx + "px";
    };

    const loop = () => {
      tx += (mx - tx) * 0.08;
      ty += (my - ty) * 0.08;
      if (trailRef.current) {
        trailRef.current.style.left = tx + "px";
        trailRef.current.style.top  = ty + "px";
      }
      rafId = requestAnimationFrame(loop);
    };

    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, [data-hover]")) {
        if (dotRef.current)  dotRef.current.style.transform  = "translate(-50%,-50%) scale(3)";
        if (trailRef.current) trailRef.current.style.opacity = "0";
      }
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, [data-hover]")) {
        if (dotRef.current)  dotRef.current.style.transform  = "translate(-50%,-50%) scale(1)";
        if (trailRef.current) trailRef.current.style.opacity = "1";
      }
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover",  onOver);
    document.addEventListener("mouseout",   onOut);
    rafId = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover",  onOver);
      document.removeEventListener("mouseout",   onOut);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Full-width hairline horizontal */}
      <div ref={lhRef} style={{
        position: "fixed", left: 0, width: "100%", height: "1px",
        background: "rgba(26,24,20,0.07)", pointerEvents: "none",
        zIndex: 9996, transform: "translateY(-50%)",
      }} />

      {/* Full-height hairline vertical */}
      <div ref={lvRef} style={{
        position: "fixed", top: 0, height: "100%", width: "1px",
        background: "rgba(26,24,20,0.07)", pointerEvents: "none",
        zIndex: 9996, transform: "translateX(-50%)",
      }} />

      {/* Lagging rotated square */}
      <div ref={trailRef} style={{
        position: "fixed", width: "18px", height: "18px",
        border: "1px solid rgba(26,24,20,0.45)", pointerEvents: "none",
        zIndex: 9997, transform: "translate(-50%,-50%) rotate(45deg)",
        transition: "opacity 0.2s ease",
      }} />

      {/* Instant square dot */}
      <div ref={dotRef} style={{
        position: "fixed", width: "4px", height: "4px",
        background: "#1a1814", pointerEvents: "none",
        zIndex: 9999, transform: "translate(-50%,-50%) scale(1)",
        transition: "transform 0.25s cubic-bezier(0.16,1,0.3,1)",
      }} />
    </>
  );
}