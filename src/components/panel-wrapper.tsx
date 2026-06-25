"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import React from "react";

interface PanelWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  num: string;
  children: React.ReactNode;
}

export default function PanelWrapper({
  isOpen,
  onClose,
  title,
  num,
  children,
}: PanelWrapperProps) {
  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={isOpen ? { x: 0 } : { x: "100%" }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 30, stiffness: 220 }}
      className="fixed top-0 right-0 z-40 h-screen w-full md:max-w-xl lg:max-w-2xl bg-[#020617]/96 backdrop-blur-2xl border-l border-white/5 flex flex-col shadow-[-15px_0_55px_rgba(0,0,0,0.85)]"
    >
      {/* Panel Top Header */}
      <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between select-none">
        <div>
          <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 uppercase">
            Node {num}
          </span>
          <h3 className="text-base md:text-lg font-black text-white uppercase tracking-wider mt-1">
            {title}
          </h3>
        </div>
        
        <button
          onClick={onClose}
          className="group flex items-center gap-1 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-[10px] font-bold uppercase tracking-widest text-neutral-400 hover:text-white transition-all cursor-pointer"
        >
          Close
          <X className="h-3.5 w-3.5 group-hover:rotate-90 transition-transform" />
        </button>
      </div>

      {/* Scrolling Content viewport */}
      <div className="flex-grow overflow-y-auto py-8 px-6 md:px-10 scroll-smooth">
        {children}
      </div>
    </motion.div>
  );
}
