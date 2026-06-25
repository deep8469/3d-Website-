"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code, CheckCircle, Rocket, HeartHandshake } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "Discover",
      description: "Thorough auditing of current business workflows, mapping user journeys, and setting product architecture specifications.",
      icon: Search,
      glow: "group-hover:text-blue-400 border-blue-500/20 group-hover:border-blue-500/50",
    },
    {
      num: "02",
      title: "Design",
      description: "Drafting user interface designs, custom interactive components, responsive wireframes, and premium styles.",
      icon: PenTool,
      glow: "group-hover:text-purple-400 border-purple-500/20 group-hover:border-purple-500/50",
    },
    {
      num: "03",
      title: "Develop",
      description: "Writing robust backend code pipelines, dynamic React components, official API integrations, and database schemas.",
      icon: Code,
      glow: "group-hover:text-cyan-400 border-cyan-500/20 group-hover:border-cyan-500/50",
    },
    {
      num: "04",
      title: "Test",
      description: "Executing detailed code audits, database lookup tests, cross-browser styling checks, and automation webhook verification.",
      icon: CheckCircle,
      glow: "group-hover:text-emerald-400 border-emerald-500/20 group-hover:border-emerald-500/50",
    },
    {
      num: "05",
      title: "Deploy",
      description: "Publishing final builds to high-performance servers, setting up SSL domains, and preparing continuous delivery pipelines.",
      icon: Rocket,
      glow: "group-hover:text-pink-400 border-pink-500/20 group-hover:border-pink-500/50",
    },
    {
      num: "06",
      title: "Support",
      description: "Overseeing server resource tracking, performing database backup schedules, and deploying functional upgrades.",
      icon: HeartHandshake,
      glow: "group-hover:text-amber-400 border-amber-500/20 group-hover:border-amber-500/50",
    },
  ];

  return (
    <section
      id="process"
      className="relative py-24 md:py-32 px-6 md:px-8 bg-[#020617] border-y border-white/5 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 uppercase">
            04. Workflow
          </span>
          <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mt-4">
            Development Process
          </h3>
        </div>

        {/* Timeline List */}
        <div className="relative">
          {/* Central timeline spine */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-neutral-800 pointer-events-none -translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-16">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row items-start md:items-center relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content Card container */}
                  <div className="w-full md:w-1/2 pl-20 md:pl-0 md:px-12">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className="group glass-panel rounded-3xl p-6 md:p-8 hover:bg-[#0f172a]/20 transition-colors border border-white/5 hover:border-white/10"
                    >
                      <span className="text-xs font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 uppercase block mb-2">
                        Phase {step.num}
                      </span>
                      <h4 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                        {step.title}
                      </h4>
                      <p className="text-xs md:text-sm text-neutral-400 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Icon Timeline Node */}
                  <div className="absolute left-0 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      className={`h-20 w-20 rounded-full bg-[#030712] border-2 flex items-center justify-center group cursor-default transition-all duration-300 shadow-md ${step.glow}`}
                    >
                      <Icon className="h-6 w-6 text-neutral-500 group-hover:scale-110 transition-transform duration-300" />
                    </motion.div>
                  </div>

                  {/* Empty node for spacing on desktop */}
                  <div className="hidden md:block w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
