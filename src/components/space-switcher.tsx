"use client";

import Link from "next/link";
import { FolderGit2, Share2 } from "lucide-react";

interface SpaceSwitcherProps {
  currentSpace: "directory" | "channel";
}

export default function SpaceSwitcher({ currentSpace }: SpaceSwitcherProps) {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-40 select-none pointer-events-auto">
      <div className="flex items-center gap-1 p-1.5 bg-slate-950/70 backdrop-blur-md rounded-full border border-white/15 shadow-[0_0_30px_rgba(0,0,0,0.6)]">
        
        {/* Directory Space Button */}
        <Link
          href="/directory"
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider transition-all duration-300 ${
            currentSpace === "directory"
              ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.45)] border border-blue-400/20"
              : "text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent"
          }`}
        >
          <FolderGit2 className={`h-3.5 w-3.5 ${currentSpace === "directory" ? "animate-pulse" : ""}`} />
          DIRECTORY SPACE
        </Link>

        {/* Channel Space Button */}
        <Link
          href="/channel"
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider transition-all duration-300 ${
            currentSpace === "channel"
              ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.45)] border border-purple-400/20"
              : "text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent"
          }`}
        >
          <Share2 className={`h-3.5 w-3.5 ${currentSpace === "channel" ? "animate-pulse" : ""}`} />
          CHANNEL SPACE
        </Link>
        
      </div>
    </div>
  );
}
