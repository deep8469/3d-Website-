"use client";

import {
  User,
  Search,
  PenTool,
  Code,
  CheckCircle,
  Rocket,
  HeartHandshake,
} from "lucide-react";

interface AboutSectionProps {
  onPlayYoutube: () => void;
}

export default function AboutSection({ onPlayYoutube }: AboutSectionProps) {
  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "50+", label: "Projects Completed" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "15+", label: "AI Systems Deployed" },
  ];

  const techBadges = [
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "SQL",
    "Python",
    "Flutter",
    "Tailwind CSS",
    "Firebase",
    "AI APIs",
    "WhatsApp Cloud API",
    "GitHub",
    "TypeScript",
    "Docker",
  ];

  const processSteps = [
    { num: "01", title: "Discover", desc: "Auditing business workflows and setting architecture blueprints.", icon: Search },
    { num: "02", title: "Design", desc: "Drafting premium UI prototypes and interactive styling tokens.", icon: PenTool },
    { num: "03", title: "Develop", desc: "Constructing robust backends, database models, and Next.js interfaces.", icon: Code },
    { num: "04", title: "Test", desc: "Conducting comprehensive responsive layout reviews and API audits.", icon: CheckCircle },
    { num: "05", title: "Deploy", desc: "Releasing production builds to scale-ready cloud hosting layers.", icon: Rocket },
    { num: "06", title: "Support", desc: "Overseeing server tracking, backups, and structural additions.", icon: HeartHandshake },
  ];

  return (
    <div className="space-y-12 text-white">
      
      {/* Bio Summary */}
      <div className="space-y-4">
        <h4 className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
          {"// Profile Dossier"}
        </h4>
        <p className="text-sm md:text-base text-neutral-400 leading-relaxed">
          Deep Mistry Creation is a technology builder and founder of DAVLABS Solutions, focused on creating practical digital solutions for businesses. He works on websites, mobile apps, custom software, AI automation, WhatsApp automation, ERP/CRM systems, and digital growth solutions.
        </p>
      </div>

      {/* Cyber Status Card & Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
        
        {/* Core Metadata Card */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between border border-white/5">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 p-[1px]">
              <div className="h-full w-full rounded-xl bg-[#030712] flex items-center justify-center">
                <User className="h-6 w-6 text-blue-400" />
              </div>
            </div>
            <div>
              <span className="block text-xs font-bold text-white font-mono uppercase">DEEP MISTRY CREATION</span>
              <span className="block text-[10px] text-emerald-400 font-mono tracking-widest uppercase animate-pulse">
                SYS_ONLINE
              </span>
            </div>
          </div>
          
          <div className="space-y-2.5 font-mono text-[10px] text-neutral-500 border-t border-white/5 pt-4">
            <div className="flex justify-between">
              <span>FOCUS:</span>
              <span className="text-white font-bold">FULL STACK & AI</span>
            </div>
            <div className="flex justify-between">
              <span>FOUNDER:</span>
              <span className="text-white font-bold">DAVLABS SOLUTIONS</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-4 border border-white/5 text-center flex flex-col justify-center"
            >
              <span className="block text-2xl font-black text-white tracking-tight">
                {stat.value}
              </span>
              <span className="block text-[9px] font-bold uppercase tracking-wider text-neutral-500 mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded YouTube Video Preview Card */}
      <div className="space-y-4 pt-4 border-t border-white/5">
        <h4 className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
          {"// Media Broadcast"}
        </h4>
        <div
          onClick={onPlayYoutube}
          className="group relative h-44 w-full rounded-2xl bg-gradient-to-br from-red-950/15 via-[#030712] to-neutral-900 border border-white/5 hover:border-red-500/35 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer overflow-hidden"
        >
          {/* Overlay grid lines */}
          <div className="absolute inset-0 bg-grid-white/[0.01] group-hover:bg-grid-white/[0.02]" />
          
          <div className="h-12 w-16 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/10 group-hover:scale-110 transition-transform duration-300 relative z-10">
            <svg className="h-6 w-6 text-white fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          
          <span className="block text-[10px] font-mono font-bold text-neutral-400 group-hover:text-white uppercase tracking-widest mt-4 relative z-10 transition-colors">
            Visit YouTube Channel
          </span>
        </div>
      </div>

      {/* Tech Stack Badge Cloud */}
      <div className="space-y-4 pt-4 border-t border-white/5">
        <h4 className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
          {"// Core Competencies"}
        </h4>
        <div className="flex flex-wrap gap-2">
          {techBadges.map((badge, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 text-[10px] font-mono font-semibold text-neutral-300 hover:border-blue-500/30 hover:text-white transition-all cursor-default"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Process Roadmap Timeline */}
      <div className="space-y-6 pt-4 border-t border-white/5">
        <h4 className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
          {"// Deployment Roadmap"}
        </h4>
        
        <div className="relative pl-6 border-l border-neutral-800 space-y-8 py-2">
          {processSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative group">
                <div className="absolute -left-[30px] top-1 h-4 w-4 rounded-full bg-[#030712] border-2 border-neutral-700 group-hover:border-blue-500 transition-colors flex items-center justify-center">
                  <div className="h-1 w-1 rounded-full bg-neutral-700 group-hover:bg-blue-500 transition-colors" />
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-neutral-500">
                      PHASE {step.num}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-neutral-700" />
                    <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5" />
                      {step.title}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 leading-relaxed max-w-md">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
