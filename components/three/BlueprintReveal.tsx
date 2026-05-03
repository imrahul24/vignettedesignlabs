"use client";
import { useEffect, useRef } from "react";

export default function BlueprintReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = window.innerWidth, H = window.innerHeight;
    let mx = W / 2, my = H / 2;   // target mouse
    let cx = W / 2, cy = H / 2;   // lerped position
    let raf: number;

    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("mousemove", onMove);

    // ── Grid lines (blueprint layer) ─────────────────────────────────────
    function drawGrid() {
      const step = 44;
      ctx!.save();
      ctx!.strokeStyle = "rgba(26,24,20,0.09)";
      ctx!.lineWidth   = 0.5;
      for (let x = 0; x < W; x += step) {
        ctx!.beginPath(); ctx!.moveTo(x, 0); ctx!.lineTo(x, H); ctx!.stroke();
      }
      for (let y = 0; y < H; y += step) {
        ctx!.beginPath(); ctx!.moveTo(0, y); ctx!.lineTo(W, y); ctx!.stroke();
      }
      ctx!.restore();
    }

    // ── Construction blocks (mid layer) ──────────────────────────────────
    let blockT = 0;
    const blocks = Array.from({ length: 9 }, (_, i) => ({
      x: W * 0.25 + (i % 3) * W * 0.25,
      y: H * 0.2  + Math.floor(i / 3) * H * 0.3,
      w: 60 + (i * 17) % 80,
      h: 20 + (i * 11) % 40,
      speed: 0.0003 + (i * 0.00007),
      phase: i * 0.7,
    }));

    function drawBlocks(t: number) {
      ctx!.save();
      blocks.forEach(b => {
        const drift = Math.sin(t * b.speed * 1000 + b.phase) * 5;
        ctx!.strokeStyle = "rgba(26,24,20,0.22)";
        ctx!.lineWidth   = 0.7;
        ctx!.strokeRect(b.x - b.w / 2, b.y - b.h / 2 + drift, b.w, b.h);
        // corner ticks
        const tk = 6;
        [[0,0],[1,0],[0,1],[1,1]].forEach(([fx,fy]) => {
          const px = b.x - b.w/2 + fx*b.w;
          const py = b.y - b.h/2 + fy*b.h + drift;
          const sx = fx === 0 ? 1 : -1;
          const sy = fy === 0 ? 1 : -1;
          ctx!.beginPath();
          ctx!.moveTo(px + sx*tk, py); ctx!.lineTo(px, py); ctx!.lineTo(px, py + sy*tk);
          ctx!.stroke();
        });
      });
      ctx!.restore();
    }

    // ── Beyond glow (center of mask) ─────────────────────────────────────
    function drawBeyond(x: number, y: number, r: number) {
      // Warm soft glow
      const grd = ctx!.createRadialGradient(x, y, 0, x, y, r * 0.55);
      grd.addColorStop(0,   "rgba(180,165,148,0.18)");
      grd.addColorStop(0.5, "rgba(160,145,130,0.07)");
      grd.addColorStop(1,   "rgba(245,242,237,0)");
      ctx!.save();
      ctx!.fillStyle = grd;
      ctx!.beginPath();
      ctx!.arc(x, y, r * 0.55, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.restore();

      // Concentric precision rings
      [0.08, 0.18, 0.32].forEach((frac, i) => {
        ctx!.save();
        ctx!.strokeStyle = `rgba(26,24,20,${0.18 - i * 0.04})`;
        ctx!.lineWidth   = 0.6;
        ctx!.beginPath();
        ctx!.arc(x, y, r * frac, 0, Math.PI * 2);
        ctx!.stroke();
        ctx!.restore();
      });

      // Center crosshair
      ctx!.save();
      ctx!.strokeStyle = "rgba(26,24,20,0.28)";
      ctx!.lineWidth   = 0.6;
      const cr = r * 0.06;
      ctx!.beginPath(); ctx!.moveTo(x - cr, y); ctx!.lineTo(x + cr, y); ctx!.stroke();
      ctx!.beginPath(); ctx!.moveTo(x, y - cr); ctx!.lineTo(x, y + cr); ctx!.stroke();
      ctx!.restore();
    }

    // ── Main loop ─────────────────────────────────────────────────────────
    function loop(t: number) {
      raf = requestAnimationFrame(loop);
      blockT = t;

      // Lerp cursor
      cx += (mx - cx) * 0.055;
      cy += (my - cy) * 0.055;

      const MASK_R = Math.min(W, H) * 0.28;

      // 1. Clear to page bg
      ctx!.clearRect(0, 0, W, H);

      // 2. Full-page blueprint grid (always visible, very faint)
      drawGrid();

      // 3. Construction blocks (always present, faint)
      drawBlocks(t);

      // 4. Draw mask reveal using compositing
      // Save state, draw mask shape, then use source-atop to paint
      // richer layers only inside the mask

      // Mask: radial gradient opacity
      ctx!.save();

      // Create off-screen to composite layers inside mask
      // We fake it with a clipping + globalAlpha fade

      // Draw a soft-edged circular clip
      const gradient = ctx!.createRadialGradient(cx, cy, 0, cx, cy, MASK_R);
      gradient.addColorStop(0,    "rgba(0,0,0,1)");
      gradient.addColorStop(0.55, "rgba(0,0,0,1)");
      gradient.addColorStop(0.82, "rgba(0,0,0,0.4)");
      gradient.addColorStop(1,    "rgba(0,0,0,0)");

      // Clip to mask region
      ctx!.beginPath();
      ctx!.arc(cx, cy, MASK_R, 0, Math.PI * 2);
      ctx!.clip();

      // Inside mask: draw stronger grid
      ctx!.strokeStyle = "rgba(26,24,20,0.2)";
      ctx!.lineWidth   = 0.6;
      const step2 = 28;
      for (let x2 = 0; x2 < W; x2 += step2) {
        ctx!.beginPath(); ctx!.moveTo(x2, 0); ctx!.lineTo(x2, H); ctx!.stroke();
      }
      for (let y2 = 0; y2 < H; y2 += step2) {
        ctx!.beginPath(); ctx!.moveTo(0, y2); ctx!.lineTo(W, y2); ctx!.stroke();
      }

      // Inside mask: richer blocks
      blocks.forEach(b => {
        const drift = Math.sin(t * 0.001 * b.speed * 1000 + b.phase) * 5;
        ctx!.strokeStyle = "rgba(26,24,20,0.45)";
        ctx!.lineWidth   = 0.8;
        ctx!.strokeRect(b.x - b.w/2, b.y - b.h/2 + drift, b.w, b.h);
      });

      ctx!.restore();

      // 5. Beyond layer at very center
      drawBeyond(cx, cy, MASK_R);

      // 6. Mask fade edge — paint page bg color radially from edge outward
      // to softly eat the reveal at the border
      const fade = ctx!.createRadialGradient(cx, cy, MASK_R * 0.72, cx, cy, MASK_R);
      fade.addColorStop(0, "rgba(245,242,237,0)");
      fade.addColorStop(1, "rgba(245,242,237,0.92)");
      ctx!.save();
      ctx!.fillStyle = fade;
      ctx!.beginPath();
      ctx!.arc(cx, cy, MASK_R, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.restore();
    }

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-[1] pointer-events-none"
    />
  );
}