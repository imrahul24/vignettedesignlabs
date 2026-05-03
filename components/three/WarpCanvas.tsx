"use client";
import { useEffect, useRef, useImperativeHandle, forwardRef } from "react";

export interface WarpCanvasRef {
  start: () => void;
  stop:  () => void;
}

const WarpCanvas = forwardRef<WarpCanvasRef>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(false);
  const tRef      = useRef(0);
  const rafRef    = useRef<number>(0);

  useImperativeHandle(ref, () => ({
    start() {
      activeRef.current = true;
      document.body.classList.add("warping");
    },
    stop() {
      activeRef.current = false;
      document.body.classList.remove("warping");
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      rafRef.current = requestAnimationFrame(draw);
      if (!activeRef.current) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      tRef.current += 0.016;
      const T = tRef.current;
      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      // Concentric warp rings — warm tones on light bg
      for (let r = 0; r < 16; r++) {
        const radius = (r + 1) * (Math.max(W, H) / 16) + Math.sin(T * 1.2 + r * 0.7) * 38;
        const hue    = (T * 35 + r * 25) % 360;
        const alpha  = 0.035 + Math.sin(T + r * 0.6) * 0.015;
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${hue}, 40%, 50%, ${alpha})`;
        ctx.lineWidth   = 1.2;
        ctx.stroke();
      }

      // Radiating lines
      for (let i = 0; i < 20; i++) {
        const angle = (i / 20) * Math.PI * 2 + T * 0.28;
        const len   = H * 0.55 + Math.sin(T * 1.8 + i) * H * 0.12;
        const hue   = (T * 28 + i * 18) % 360;
        ctx.beginPath();
        ctx.moveTo(W / 2, H / 2);
        ctx.lineTo(W / 2 + Math.cos(angle) * len, H / 2 + Math.sin(angle) * len);
        ctx.strokeStyle = `hsla(${hue}, 35%, 45%, 0.025)`;
        ctx.lineWidth   = 1;
        ctx.stroke();
      }

      // Central warm glow
      const grd = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, H * 0.5);
      const pulse = 0.06 + Math.sin(T * 2.2) * 0.025;
      grd.addColorStop(0,   `rgba(140, 123, 110, ${pulse})`);
      grd.addColorStop(0.5, `rgba(180, 160, 140, 0.015)`);
      grd.addColorStop(1,   "rgba(245, 242, 237, 0)");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-[2] pointer-events-none opacity-0 transition-opacity duration-500"
      style={{ opacity: 0 }}
      id="warp-canvas"
    />
  );
});

WarpCanvas.displayName = "WarpCanvas";
export default WarpCanvas;
