"use client";

interface Props {
  onHoverStart?: () => void;
  onHoverEnd?:   () => void;
}

export default function ComingSoonText({ onHoverStart, onHoverEnd }: Props) {
  return (
    <span
      className="coming-soon-text group relative inline-block font-mono italic tracking-[0.32em] uppercase select-none cursor-none"
      style={{ fontSize: "clamp(11px, 1.2vw, 16px)", color: "#1a1814", paddingBottom: "10px" }}
      onMouseEnter={() => {
        onHoverStart?.();
        const wc = document.getElementById("warp-canvas");
        if (wc) (wc as HTMLCanvasElement).style.opacity = "1";
      }}
      onMouseLeave={() => {
        onHoverEnd?.();
        const wc = document.getElementById("warp-canvas");
        if (wc) (wc as HTMLCanvasElement).style.opacity = "0";
      }}
      data-hover
    >
      <span className="relative z-10">Coming Soon</span>

      {/* Glitch layer 1 */}
      <span
        aria-hidden
        className="absolute inset-0 text-[#cc3355] opacity-0 group-hover:opacity-100 pointer-events-none"
        style={{ fontFamily: "inherit", letterSpacing: "inherit", fontSize: "inherit", fontStyle: "inherit", textTransform: "inherit" }}
      />
      {/* Glitch layer 2 */}
      <span
        aria-hidden
        className="absolute inset-0 text-[#22ccaa] opacity-0 group-hover:opacity-100 pointer-events-none"
        style={{ fontFamily: "inherit", letterSpacing: "inherit", fontSize: "inherit", fontStyle: "inherit", textTransform: "inherit" }}
      />

      {/* Underline sweep */}
      <span
        className="absolute bottom-[6px] left-0 h-[1px] w-0 bg-[#1a1814] transition-all duration-500 group-hover:w-full"
        aria-hidden
      />

      <style jsx>{`
        @keyframes glitch-1 {
          0%   { transform: translate(-2px,0); clip-path: polygon(0 15%,100% 15%,100% 40%,0 40%); opacity:0.75; }
          25%  { transform: translate(2px,-1px); clip-path: polygon(0 60%,100% 60%,100% 85%,0 85%); opacity:0.6; }
          50%  { transform: translate(-1px,1px); clip-path: polygon(0 5%,100% 5%,100% 25%,0 25%); opacity:0.85; }
          75%  { transform: translate(3px,0); clip-path: polygon(0 70%,100% 70%,100% 95%,0 95%); opacity:0.5; }
          100% { transform: translate(-2px,0); clip-path: polygon(0 15%,100% 15%,100% 40%,0 40%); opacity:0.75; }
        }
        @keyframes glitch-2 {
          0%   { transform: translate(2px,0); clip-path: polygon(0 55%,100% 55%,100% 75%,0 75%); opacity:0.7; }
          25%  { transform: translate(-2px,1px); clip-path: polygon(0 20%,100% 20%,100% 45%,0 45%); opacity:0.85; }
          50%  { transform: translate(1px,-1px); clip-path: polygon(0 80%,100% 80%,100% 100%,0 100%); opacity:0.55; }
          75%  { transform: translate(-3px,0); clip-path: polygon(0 0%,100% 0%,100% 20%,0 20%); opacity:0.8; }
          100% { transform: translate(2px,0); clip-path: polygon(0 55%,100% 55%,100% 75%,0 75%); opacity:0.7; }
        }
        .group:hover span:nth-child(2) { animation: glitch-1 0.28s steps(1) infinite; }
        .group:hover span:nth-child(3) { animation: glitch-2 0.28s steps(1) infinite; animation-delay: 0.05s; }
      `}</style>
    </span>
  );
}