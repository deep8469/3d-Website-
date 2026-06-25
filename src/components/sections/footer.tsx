"use client";

import { ArrowUp } from "lucide-react";

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#020617] border-t border-white/5 py-12 px-6 md:px-8 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side Info */}
        <div className="text-center md:text-left">
          <p className="text-xs md:text-sm text-neutral-500 font-medium">
            © 2026 Deep Mistry Creation. Built with vision by{" "}
            <a
              href="https://www.davlabs.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white transition-colors underline underline-offset-4"
            >
              DAVLABS Solutions
            </a>
            .
          </p>
        </div>

        {/* Right Side: Back to Top */}
        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 px-4 py-2 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-xs font-semibold uppercase tracking-wider text-neutral-400 hover:text-white cursor-pointer"
        >
          Back To Top
          <ArrowUp className="h-3.5 w-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>

      </div>
    </footer>
  );
}
