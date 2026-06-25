"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroLoaderProps {
  onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [showStart, setShowStart] = useState(false);
  const [exiting, setExiting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);

  // ── Particle canvas ──────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number; y: number;
      vx: number; vy: number;
      r: number; alpha: number;
      color: string;
    };

    const colors = ["#3b82f6", "#8b5cf6", "#06b6d4", "#a855f7"];
    const particles: Particle[] = Array.from({ length: 90 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.6 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, "0");
        ctx.fill();

        // subtle glow
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
      });
      animFrameRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // ── Progress bar ─────────────────────────────────────────────────────────────
  useEffect(() => {
    // Fast fill to 90%, then pause, then snap to 100%
    const stages = [
      { target: 30, duration: 400 },
      { target: 60, duration: 500 },
      { target: 85, duration: 700 },
      { target: 100, duration: 600 },
    ];

    let current = 0;
    let stageIndex = 0;

    const runStage = () => {
      if (stageIndex >= stages.length) {
        setTimeout(() => setShowStart(true), 300);
        return;
      }
      const { target, duration } = stages[stageIndex];
      const start = current;
      const diff = target - start;
      const startTime = performance.now();

      const tick = (now: number) => {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        current = Math.round(start + diff * eased);
        setProgress(current);
        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          stageIndex++;
          setTimeout(runStage, 80);
        }
      };
      requestAnimationFrame(tick);
    };

    const initialDelay = setTimeout(runStage, 500);
    return () => clearTimeout(initialDelay);
  }, []);

  // ── Handle START click ────────────────────────────────────────────────────────
  const handleStart = () => {
    setExiting(true);
    setTimeout(onComplete, 900);
  };

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "linear-gradient(135deg, #020409 0%, #050b18 50%, #08041a 100%)" }}
        >
          {/* Particle canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

          {/* Ambient glow blobs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 pointer-events-none"
            style={{ background: "radial-gradient(circle, #3b82f6, transparent 70%)", filter: "blur(60px)", animation: "pulse 6s ease-in-out infinite" }} />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 pointer-events-none"
            style={{ background: "radial-gradient(circle, #8b5cf6, transparent 70%)", filter: "blur(60px)", animation: "pulse 8s ease-in-out infinite reverse" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 pointer-events-none"
            style={{ background: "radial-gradient(circle, #06b6d4, transparent 60%)", filter: "blur(80px)" }} />

          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center gap-8 px-6 w-full max-w-md"
          >
            {/* Logo */}
            <div className="flex flex-col items-center gap-3">
              {/* DAVLABS SVG Logo mark */}
              <div className="relative">
                <div className="absolute inset-0 rounded-full blur-2xl opacity-60"
                  style={{ background: "radial-gradient(circle, #3b82f6 0%, #8b5cf6 100%)" }} />
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none" className="relative z-10">
                  <rect width="72" height="72" rx="18" fill="url(#logoGrad)" />
                  <polygon points="36,14 54,42 18,42" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeLinejoin="round" />
                  <polygon points="36,28 48,52 24,52" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinejoin="round" />
                  <circle cx="36" cy="36" r="4" fill="#93c5fd" />
                  <defs>
                    <linearGradient id="logoGrad" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0f172a" />
                      <stop offset="100%" stopColor="#1e1b4b" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Brand name */}
              <div className="text-center">
                <p className="font-mono text-[10px] tracking-[0.5em] text-blue-400/70 uppercase mb-1">
                  DEEP MISTRY
                </p>
                <h1 className="font-mono text-3xl md:text-4xl font-black tracking-[0.2em] uppercase"
                  style={{ background: "linear-gradient(90deg, #60a5fa, #a78bfa, #67e8f9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  DAVLABS
                </h1>
                <p className="font-mono text-[9px] tracking-[0.6em] text-purple-400/60 uppercase mt-1">
                  SOLUTIONS
                </p>
              </div>
            </div>

            {/* Status text */}
            <motion.p
              key={showStart ? "ready" : "loading"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-[11px] tracking-[0.3em] text-blue-300/70 uppercase text-center"
            >
              {showStart ? "System Ready" : "Initializing Digital Experience..."}
            </motion.p>

            {/* Progress bar */}
            <div className="w-full">
              <div className="flex justify-between mb-2">
                <span className="font-mono text-[9px] tracking-widest text-neutral-500 uppercase">Loading</span>
                <span className="font-mono text-[9px] tracking-widest text-blue-400/70">{progress}%</span>
              </div>
              <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4)",
                    boxShadow: "0 0 12px #3b82f6, 0 0 24px #8b5cf680",
                  }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
              {/* Segment ticks */}
              <div className="flex justify-between mt-1.5">
                {[0, 25, 50, 75, 100].map((tick) => (
                  <div key={tick} className={`w-px h-1.5 transition-colors duration-300 ${progress >= tick ? "bg-blue-400/60" : "bg-white/10"}`} />
                ))}
              </div>
            </div>

            {/* START button — appears after load */}
            <AnimatePresence>
              {showStart && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  onClick={handleStart}
                  className="relative group px-12 py-3.5 font-mono text-xs font-bold tracking-[0.4em] uppercase overflow-hidden"
                  style={{ border: "1px solid rgba(96,165,250,0.4)" }}
                >
                  {/* Button glow bg */}
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))" }} />
                  {/* Animated border shimmer */}
                  <span className="absolute inset-0 pointer-events-none"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(96,165,250,0.3), transparent)", animation: "shimmer 2s infinite linear" }} />
                  <span className="relative z-10"
                    style={{ background: "linear-gradient(90deg, #60a5fa, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    START
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-6 h-6 border-l border-t border-blue-500/30" />
            <div className="absolute top-4 right-4 w-6 h-6 border-r border-t border-purple-500/30" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-l border-b border-blue-500/30" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-r border-b border-purple-500/30" />
          </motion.div>

          {/* Bottom branding */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-6 font-mono text-[9px] tracking-[0.5em] text-neutral-600 uppercase"
          >
            www.davlabs.in
          </motion.div>
        </motion.div>
      ) : null}

      {/* Keyframe styles */}
      <style jsx global>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </AnimatePresence>
  );
}
