"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onStart: () => void;
}

const phrases = [
  "Initializing Core...",
  "Configuring Workspace...",
  "Applying Cyberpunk Aesthetics...",
  "Cooking Digital Experiences..."
];

export default function LoadingScreen({ onStart }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [activePhrase, setActivePhrase] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const duration = 1800; // Fast initial count
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setIsReady(true);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    // Rotate phrases slowly
    const phraseInterval = setInterval(() => {
      setActivePhrase((prev) => (prev < phrases.length - 1 ? prev + 1 : prev));
    }, 450);

    return () => {
      clearInterval(timer);
      clearInterval(phraseInterval);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] as const }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712] font-sans text-white select-none"
    >
      <div className="relative flex flex-col items-center max-w-sm w-full px-6">
        {/* Glow backdrop circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[220px] w-[220px] rounded-full bg-blue-600/10 blur-[90px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[160px] w-[160px] rounded-full bg-purple-600/10 blur-[70px]" />

        {/* Counter or Start Button */}
        <div className="h-44 w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isReady ? (
              <motion.div
                key="counter"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-8xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-700 select-none"
              >
                {Math.round(progress)}%
              </motion.div>
            ) : (
              <motion.button
                key="start-btn"
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -15 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onStart}
                className="px-10 py-5 rounded-2xl border border-blue-500 bg-blue-600/10 text-white font-mono text-xl font-bold tracking-widest uppercase cursor-pointer hover:bg-blue-500/20 shadow-[0_0_35px_rgba(59,130,246,0.35)] hover:shadow-[0_0_55px_rgba(59,130,246,0.55)] transition-all duration-300"
              >
                START /&gt;
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Phrase transition */}
        <div className="h-6 mt-6 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            {!isReady ? (
              <motion.p
                key={activePhrase}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="text-xs md:text-sm font-semibold tracking-[0.2em] text-neutral-400 uppercase text-center"
              >
                {phrases[activePhrase]}
              </motion.p>
            ) : (
              <motion.p
                key="ready-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs font-mono tracking-[0.25em] text-blue-400 uppercase text-center animate-pulse"
              >
                SYSTEM READY
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Modern thin loading bar */}
        <div className="w-full mt-8">
          <AnimatePresence>
            {!isReady && (
              <motion.div
                initial={{ opacity: 1, height: 1 }}
                exit={{ opacity: 0, height: 0 }}
                className="w-full h-[1px] bg-neutral-900 rounded-full overflow-hidden relative"
              >
                <motion.div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
