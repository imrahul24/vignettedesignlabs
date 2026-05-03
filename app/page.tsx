"use client";
import dynamic           from "next/dynamic";
import CustomCursor      from "@/components/ui/CustomCursor";
import Scanline          from "@/components/ui/Scanline";
import ComingSoonSection from "@/components/sections/ComingSoonSection";

const BlueprintReveal = dynamic(() => import("@/components/three/BlueprintReveal"), { ssr: false });

export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#f5f2ed]">
      <CustomCursor />
      <Scanline />
      <div className="noise-overlay" aria-hidden />

      {/* Blueprint reveal canvas */}
      <BlueprintReveal />

      {/* UI */}
      <ComingSoonSection />
    </main>
  );
}