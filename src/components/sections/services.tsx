"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Cpu,
  Bot,
  MessageSquareCode,
  Database,
  ShoppingBag,
  TrendingUp,
  Palette,
} from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      title: "Website Development",
      description: "Custom high-performance websites built with Next.js, optimized for SEO, speed, and responsiveness.",
      icon: Globe,
      color: "from-blue-500/20 to-cyan-500/20",
      glowColor: "group-hover:shadow-blue-500/10",
    },
    {
      title: "Mobile App Development",
      description: "Interactive cross-platform iOS and Android applications developed using Flutter for fluid and native-like experiences.",
      icon: Smartphone,
      color: "from-purple-500/20 to-pink-500/20",
      glowColor: "group-hover:shadow-purple-500/10",
    },
    {
      title: "Custom Software Development",
      description: "Tailored backend systems, microservices, and unique codebase integrations addressing specific operational challenges.",
      icon: Cpu,
      color: "from-indigo-500/20 to-blue-500/20",
      glowColor: "group-hover:shadow-indigo-500/10",
    },
    {
      title: "AI Automation",
      description: "Smart integrations of LLMs, lead generation systems, autonomous AI agents, and workflows that streamline repetitive processes.",
      icon: Bot,
      color: "from-cyan-500/20 to-teal-500/20",
      glowColor: "group-hover:shadow-cyan-500/10",
    },
    {
      title: "WhatsApp Automation",
      description: "Custom notification channels, chat systems, auto-responders, and APIs using the official WhatsApp Cloud API.",
      icon: MessageSquareCode,
      color: "from-emerald-500/20 to-green-500/20",
      glowColor: "group-hover:shadow-emerald-500/10",
    },
    {
      title: "ERP & CRM Solutions",
      description: "Integrated business systems that organize finances, track inventory, log customer leads, and align operations.",
      icon: Database,
      color: "from-violet-500/20 to-fuchsia-500/20",
      glowColor: "group-hover:shadow-violet-500/10",
    },
    {
      title: "E-Commerce Solutions",
      description: "Scale-ready online storefronts complete with inventory systems, product catalogs, and secure payment pathways.",
      icon: ShoppingBag,
      color: "from-amber-500/20 to-orange-500/20",
      glowColor: "group-hover:shadow-amber-500/10",
    },
    {
      title: "Digital Marketing",
      description: "Growth campaigns, SEO architecture, lead generation channels, and performance marketing designed to increase sales.",
      icon: TrendingUp,
      color: "from-rose-500/20 to-red-500/20",
      glowColor: "group-hover:shadow-rose-500/10",
    },
    {
      title: "Branding & Design",
      description: "Futuristic and premium logo design, color schemes, brand strategy, visual identities, and interactive Figma prototypes.",
      icon: Palette,
      color: "from-fuchsia-500/20 to-purple-500/20",
      glowColor: "group-hover:shadow-fuchsia-500/10",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <p className="text-xs text-neutral-400 leading-relaxed">
          Deep Mistry Creation provides specialized custom engineering services to help operations digitize, automate, and scale.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`group glass-panel rounded-2xl p-6 hover:bg-[#0f172a]/30 border border-white/5 hover:border-white/10 hover:shadow-lg transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${service.glowColor}`}
            >
              {/* Floating glow mesh */}
              <div className={`absolute -top-12 -right-12 h-28 w-28 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500`} />

              <div>
                {/* Icon wrapper */}
                <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:border-white/20 group-hover:bg-white/10 transition-colors">
                  <Icon className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
                </div>

                <h4 className="text-sm font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h4>
                
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
