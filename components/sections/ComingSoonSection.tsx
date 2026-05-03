"use client";


export default function ComingSoonSection() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 10, pointerEvents: "none" }}>

      {/* TOP BAR */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        display: "flex", justifyContent: "space-between", alignItems: "flex-start",
        padding: "24px 28px",
        opacity: 0, animation: "fade-in 1.4s ease 0.4s forwards",
      }}>
       
        
      </div>

      {/* TRUE CENTER */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        display: "flex", flexDirection: "column",
        alignItems: "center",
        gap: "28px",
      }}>

      {/* Logo + Coming Soon */}
    <div className="flex flex-col items-center gap-1">
      <img src="/logo.png" alt="VDL" style={{ width: "152px", opacity: 0.85 }} />
      <p style={{
        fontFamily: "Futura PT, Futura, Century Gothic, Trebuchet MS, sans-serif",
        fontSize: "clamp(11px, 1.1vw, 15px)",
        marginTop: "-40px",
        letterSpacing: "0.38em",
        textTransform: "uppercase",
        color: "rgba(26,24,20,0.7)",
        whiteSpace: "nowrap",
      }}>
        Coming Soon
      </p>
    </div>

        {/* Divider */}
        <div style={{
          width: "1px", height: "48px",
          background: "rgba(26,24,20,0.15)",
          opacity: 0, animation: "fade-in 1.4s ease 1s forwards",
        }} />

        {/* System text */}
        <div style={{
          textAlign: "center",
          opacity: 0, animation: "fade-in 1.4s ease 1.1s forwards",
        }}>
          <div style={{ fontFamily: "Courier Prime, Courier New, monospace", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", lineHeight: 2.2, color: "rgba(26,24,20,0.8)" }}>
            Blueprint To Beyond
          </div>
        </div>

      </div>

      {/* BOTTOM CENTER */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        display: "flex", justifyContent: "center",
        paddingBottom: "28px",
        opacity: 0, animation: "fade-in 1.4s ease 1.4s forwards",
      }}>
    
      </div>


    </div>
  );
}