"use client";

import dynamic from "next/dynamic";

const ThreeCanvas = dynamic(() => import("@/components/three-canvas"), { ssr: false });

interface HeroSectionProps {
  isStarted: boolean;
  onSelectPanel: (panel: "about" | "services" | "projects" | "davlabs" | "contact" | "youtube" | "github" | "linkedin") => void;
  mode?: "directory" | "channel";
}

export default function HeroSection({ isStarted, onSelectPanel, mode = "directory" }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#020617] via-[#030712] to-[#020617]"
    >
      {/* 3D background with entrance triggers & clicking handles */}
      <ThreeCanvas isStarted={isStarted} onSelectPanel={onSelectPanel} mode={mode} />

      {/* Decorative gradient glowing spots */}
      <div className="absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />

      {/* Interactive grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#020617_90%)] pointer-events-none" />
    </section>
  );
}



