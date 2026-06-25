"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function DavlabsSection() {
  const offerings = [
    "Enterprise Websites & Apps",
    "Tailored AI Integrations",
    "WhatsApp Automated Operations",
    "Digital Growth Campaigns",
    "Custom CRM & ERP Portals",
    "Branding & User Interface Design",
  ];

  return (
    <div className="space-y-8">
      
      {/* Brand Header */}
      <div className="space-y-4">
        <h4 className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
          {"// Agency Showcase"}
        </h4>
        <p className="text-sm md:text-base text-neutral-400 leading-relaxed">
          DAVLABS Solutions helps businesses grow through websites, mobile apps, AI automation, custom software, branding, digital marketing, and business automation.
        </p>
      </div>

      {/* Cyber Panel Core */}
      <div className="glass-panel-glow rounded-2xl p-6 border border-white/5 relative overflow-hidden text-center flex flex-col items-center">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-blue-500/5 blur-2xl pointer-events-none" />
        
        {/* Center hub graphics */}
        <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center p-[1px] mb-4 shadow-lg shadow-blue-500/10">
          <div className="h-full w-full rounded-full bg-[#030712] flex items-center justify-center font-mono text-base font-bold text-white">
            DAV
          </div>
        </div>

        <h4 className="text-base font-bold text-white mb-1 uppercase tracking-wider">
          DAVLABS Solutions
        </h4>
        <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-6">
          Official Digital Venture
        </span>

        {/* Offerings Grid */}
        <div className="w-full text-left space-y-3 mb-8 border-t border-white/5 pt-6">
          {offerings.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 text-neutral-300">
              <CheckCircle2 className="h-4.5 w-4.5 text-blue-500 shrink-0" />
              <span className="text-xs font-semibold tracking-wide">{item}</span>
            </div>
          ))}
        </div>

        {/* External Redirect Link */}
        <a
          href="https://www.davlabs.in"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-1.5 py-3.5 rounded-xl bg-white text-black font-bold text-xs tracking-wider uppercase hover:bg-neutral-200 transition-colors cursor-pointer shadow-md"
        >
          Visit DAVLABS
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

    </div>
  );
}
