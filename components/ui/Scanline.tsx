export default function Scanline() {
  return (
    <div
      className="fixed left-0 w-full h-[1px] z-[5] pointer-events-none"
      style={{
        background: "rgba(26,24,20,0.04)",
        animation:  "scanline 9s linear infinite",
      }}
      aria-hidden
    />
  );
}
