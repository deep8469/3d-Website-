"use client";

import { motion } from "framer-motion";

export default function TechSection() {
  const row1 = [
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "SQL",
    "Python",
    "TypeScript",
  ];

  const row2 = [
    "Flutter",
    "Tailwind CSS",
    "Firebase",
    "AI APIs",
    "WhatsApp Cloud API",
    "GitHub",
    "Docker",
  ];

  // Double the rows for infinite seamless looping
  const duplicatedRow1 = [...row1, ...row1];
  const duplicatedRow2 = [...row2, ...row2];

  return (
    <section
      id="tech"
      className="relative py-24 md:py-32 px-6 md:px-8 bg-[#030712] overflow-hidden select-none"
    >
      {/* Visual lighting */}
      <div className="absolute top-1/2 left-0 h-[300px] w-[300px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 uppercase">
            05. Competency
          </span>
          <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mt-4">
            Tech Stack
          </h3>
        </div>

        {/* Marquee Container wrapper */}
        <div className="flex flex-col gap-6 w-full overflow-hidden relative py-6">
          {/* Shadow fades on the edges */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#030712] to-transparent z-10 pointer-events-none" />

          {/* Row 1: Leftward moving */}
          <div className="flex w-max">
            <motion.div
              animate={{ x: [0, "-50%"] }}
              transition={{
                ease: "linear",
                duration: 25,
                repeat: Infinity,
              }}
              className="flex gap-4 md:gap-6 pr-4 md:pr-6 whitespace-nowrap"
            >
              {duplicatedRow1.map((item, idx) => (
                <div
                  key={idx}
                  className="px-6 py-3 rounded-full border border-white/5 bg-[#0f172a]/30 hover:border-blue-500/30 hover:bg-[#0f172a]/70 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all text-sm font-semibold tracking-wide text-neutral-300 hover:text-white cursor-default"
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Rightward moving */}
          <div className="flex w-max">
            <motion.div
              animate={{ x: ["-50%", 0] }}
              transition={{
                ease: "linear",
                duration: 28,
                repeat: Infinity,
              }}
              className="flex gap-4 md:gap-6 pr-4 md:pr-6 whitespace-nowrap"
            >
              {duplicatedRow2.map((item, idx) => (
                <div
                  key={idx}
                  className="px-6 py-3 rounded-full border border-white/5 bg-[#0f172a]/30 hover:border-purple-500/30 hover:bg-[#0f172a]/70 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-all text-sm font-semibold tracking-wide text-neutral-300 hover:text-white cursor-default"
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
