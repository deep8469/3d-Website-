"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ArrowRight, CheckCircle2 } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  challenge: string;
  solution: string;
  results: string[];
}

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "Business Website Development",
      description: "A premium corporate web platform designed for a logistics corporation, featuring real-time tracking dashboard integrations, SEO optimization, and rich smooth UI transitions.",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
      challenge: "The client required a highly engaging public site that loads complicated shipment metrics and map projections dynamically while maintaining outstanding core web vitals for global search rankings.",
      solution: "Leveraged Next.js Server Components for static layouts and pre-rendering, combined with dynamic client modules for tracking systems. Styled with Tailwind CSS and animated using Framer Motion.",
      results: [
        "50% reduction in page load speed (under 1.2s)",
        "Lighthouse performance rating at 98%",
        "30% boost in online customer inquiries"
      ]
    },
    {
      id: 2,
      title: "WhatsApp Automation System",
      description: "Automated support system leveraging the official WhatsApp Cloud API, linking customer inquiries to automated bot agents and ticketing support engines.",
      tech: ["Node.js", "Express", "WhatsApp API", "MongoDB", "SQL"],
      challenge: "A retail client handling over 4,000+ support messages daily faced massive lag times, lost leads, and disorganized customer communication pipelines.",
      solution: "Engineered a custom service webhook listener linking with the official WhatsApp Cloud API, sorting chat queries using a logical NLP parser, and automatically forwarding complex queries to human agents.",
      results: [
        "85% reduction in support response times",
        "Handled 90% of basic inquiries without human agents",
        "Increased customer conversion ratios by 22%"
      ]
    },
    {
      id: 3,
      title: "Custom ERP/CRM Software",
      description: "An integrated business portal constructed to coordinate client tracking databases, sales, pipeline pipelines, client invoice automation, and financial reporting.",
      tech: ["React", "Express", "MongoDB", "Tailwind CSS", "Node.js"],
      challenge: "The company struggled to align internal data across three disparate platforms, causing invoice errors and duplicate customer entries.",
      solution: "Architected a single-point-of-truth ERP dashboard. Created custom modules for customer management, automated invoice drafting, role-based controls, and quick Excel export files.",
      results: [
        "Saved 20+ staff hours weekly on administrative tasks",
        "Eliminated billing entry mismatch to 0%",
        "Centralized reporting into 1 live metrics panel"
      ]
    },
    {
      id: 4,
      title: "AI Agent for Lead Management",
      description: "An autonomous AI assistant designed to extract cold leads, interact with prospective clients via email, qualify them, and schedule sales calendar meetings.",
      tech: ["Python", "OpenAI API", "LangChain", "Firebase"],
      challenge: "Sales associates spent 65% of their working hours parsing unqualified email responses and scheduling meetings manually.",
      solution: "Developed an autonomous agent using LangChain and GPT-4. The agent handles inbound emails, judges interest level using sentiment analyses, answers product FAQs, and logs discovery calls.",
      results: [
        "Qualified leads increased by 140%",
        "Sales teams booked 3x more discovery meetings monthly",
        "AI response loop runs 24/7 with zero overhead"
      ]
    },
    {
      id: 5,
      title: "E-Commerce Website",
      description: "A scale-ready online storefront designed for modern retail, complete with secure payment gateways, inventory sync, and a premium shopping cart experience.",
      tech: ["Next.js", "Tailwind CSS", "Firebase", "Stripe API"],
      challenge: "An apparel merchant needed a sleek digital catalog that could handle rapid checkouts, flash sales load spikes, and real-time inventory adjustments.",
      solution: "Engineered a headless storefront with Next.js static page generation for products. Connected Stripe Checkout for secure transactions and utilized Firestore for instantaneous stock updates.",
      results: [
        "100% server uptime during flash sales",
        "Cart abandonment rates decreased by 18%",
        "Seamless credit card and UPI payments integrated"
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <p className="text-xs text-neutral-400 leading-relaxed">
          Deep Mistry Creation coordinates engineering solutions centered on performance, robust databases, and automation frameworks.
        </p>
      </div>

      {/* Projects List Stack */}
      <div className="space-y-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group glass-panel rounded-2xl p-6 hover:bg-[#0f172a]/20 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Visual Tech Backdrop */}
              <div className="h-32 w-full rounded-xl mb-4 bg-gradient-to-br from-blue-900/35 via-indigo-950/35 to-purple-900/35 border border-white/5 flex items-center justify-center relative overflow-hidden group-hover:border-white/10 transition-colors">
                <div className="absolute inset-0 bg-grid-white/[0.01] group-hover:bg-grid-white/[0.03] transition-colors" />
                <div className="h-9 w-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                  <ExternalLink className="h-4 w-4 text-neutral-400 group-hover:text-white" />
                </div>
              </div>

              <h4 className="text-base font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h4>
              
              <p className="text-[11px] text-neutral-400 leading-relaxed mb-4">
                {project.description}
              </p>
            </div>

            <div>
              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-neutral-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* View Case Study trigger */}
              <button
                onClick={() => setActiveProject(project)}
                className="w-full cursor-pointer flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-white/10 bg-white/5 group-hover:bg-white/10 group-hover:border-blue-500/50 text-[10px] font-bold uppercase tracking-wider text-white transition-all duration-300"
              >
                View Case Study
                <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Inner modal display */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-lg w-full max-h-[80vh] overflow-y-auto glass-panel-glow rounded-2xl p-6 z-10 border border-white/15"
            >
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="text-[9px] font-mono tracking-widest text-blue-400 uppercase">
                Case Study
              </span>
              
              <h3 className="text-lg font-bold text-white uppercase tracking-wide mt-1 mb-4">
                {activeProject.title}
              </h3>

              <div className="space-y-4 text-xs">
                <div>
                  <h4 className="font-mono text-neutral-500 uppercase tracking-wider mb-1">
                    The Challenge
                  </h4>
                  <p className="text-neutral-300 leading-relaxed">
                    {activeProject.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-neutral-500 uppercase tracking-wider mb-1">
                    Our Solution
                  </h4>
                  <p className="text-neutral-300 leading-relaxed">
                    {activeProject.solution}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <h4 className="font-mono text-neutral-500 uppercase tracking-wider mb-2">
                    Key Outcomes
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.results.map((res, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-neutral-300">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
