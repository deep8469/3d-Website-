"use client";

import { motion } from "framer-motion";

interface Signboard {
  label: string;
  id: "about" | "services" | "projects" | "davlabs" | "contact";
  tilt: string;
  color: string;
  glow: string;
  side: "left" | "right";
  top: string;
}

interface CyberSignpostProps {
  onSelect: (panel: "about" | "services" | "projects" | "davlabs" | "contact") => void;
  activePanel: string | null;
}

export default function CyberSignpost({ onSelect, activePanel }: CyberSignpostProps) {
  const signboards: Signboard[] = [
    {
      label: "Profile",
      id: "about",
      tilt: "rotate-[3deg]",
      color: "border-cyan-500/30 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/5",
      glow: "shadow-[0_0_15px_rgba(6,182,212,0.25)]",
      side: "right",
      top: "top-4",
    },
    {
      label: "Services",
      id: "services",
      tilt: "rotate-[-2deg]",
      color: "border-blue-500/30 text-blue-400 hover:border-blue-400 hover:bg-blue-500/5",
      glow: "shadow-[0_0_15px_rgba(59,130,246,0.25)]",
      side: "left",
      top: "top-16",
    },
    {
      label: "Projects",
      id: "projects",
      tilt: "rotate-[1deg]",
      color: "border-purple-500/30 text-purple-400 hover:border-purple-400 hover:bg-purple-500/5",
      glow: "shadow-[0_0_15px_rgba(168,85,247,0.25)]",
      side: "right",
      top: "top-28",
    },
    {
      label: "DAVLABS",
      id: "davlabs",
      tilt: "rotate-[-3deg]",
      color: "border-pink-500/30 text-pink-400 hover:border-pink-400 hover:bg-pink-500/5",
      glow: "shadow-[0_0_15px_rgba(236,72,153,0.25)]",
      side: "left",
      top: "top-40",
    },
    {
      label: "Contact",
      id: "contact",
      tilt: "rotate-[2deg]",
      color: "border-amber-500/30 text-amber-400 hover:border-amber-400 hover:bg-amber-500/5",
      glow: "shadow-[0_0_15px_rgba(245,158,11,0.25)]",
      side: "right",
      top: "top-52",
    },
  ];

  return (
    <div className="fixed left-12 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center select-none">
      
      {/* Upper mount lamp */}
      <div className="h-2.5 w-2.5 rounded-full bg-neutral-600 border border-neutral-500 mb-1" />

      {/* Main Support Rod */}
      <div className="w-[4px] h-[280px] bg-gradient-to-b from-neutral-700 via-neutral-500 to-neutral-800 rounded-full relative shadow-lg">
        
        {/* Floating Signboards */}
        {signboards.map((board) => {
          const isLeft = board.side === "left";
          const isActive = activePanel === board.id;

          return (
            <motion.button
              key={board.id}
              onClick={() => onSelect(board.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`absolute cursor-pointer py-1.5 px-4 rounded-md border font-mono text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${board.top} ${board.tilt} ${
                isActive
                  ? `bg-neutral-900 border-white/60 text-white ${board.glow}`
                  : `bg-[#030712]/90 border-white/10 ${board.color}`
              } ${isLeft ? "right-[4px] origin-right" : "left-[4px] origin-left"}`}
            >
              {/* Connector Pin */}
              <div
                className={`absolute top-1/2 -translate-y-1/2 h-[2px] w-2 bg-neutral-600 ${
                  isLeft ? "-right-2" : "-left-2"
                }`}
              />
              {board.label}
            </motion.button>
          );
        })}
      </div>

      {/* Ground Mount */}
      <div className="h-4 w-6 bg-gradient-to-t from-neutral-800 to-neutral-600 rounded-t-md mt-1" />
    </div>
  );
}
