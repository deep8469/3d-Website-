"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Globe, Send, Check } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Website Development",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const projectTypes = [
    "Website Development",
    "Mobile App Development",
    "Custom Software Development",
    "AI Automation",
    "WhatsApp Automation",
    "ERP & CRM Solutions",
    "E-Commerce Solutions",
    "Other",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        projectType: "Website Development",
        message: "",
      });

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 4000);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      
      {/* Bio / Description */}
      <div className="space-y-4">
        <h4 className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase">
          {"// Form Transmission"}
        </h4>
        <p className="text-xs text-neutral-400 leading-relaxed">
          Submit your project requirements, API integration specs, or general operational questions directly through the system.
        </p>
      </div>

      {/* Form Container */}
      <div className="glass-panel-glow rounded-2xl p-6 border border-white/5 relative">
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Name & Email */}
          <div className="space-y-4">
            <div>
              <label className="block text-[9px] font-mono font-bold text-neutral-500 uppercase tracking-wider mb-1.5">
                Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Deep Mistry Creation"
                className="w-full px-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-white placeholder-neutral-600 focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.1)] outline-none transition-all text-xs font-medium"
              />
            </div>
            
            <div>
              <label className="block text-[9px] font-mono font-bold text-neutral-500 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="contact@davlabs.in"
                className="w-full px-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-white placeholder-neutral-600 focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.1)] outline-none transition-all text-xs font-medium"
              />
            </div>
          </div>

          {/* Project Type */}
          <div>
            <label className="block text-[9px] font-mono font-bold text-neutral-500 uppercase tracking-wider mb-1.5">
              Project Type
            </label>
            <select
              value={formData.projectType}
              onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-white/5 bg-[#030712] text-white focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.1)] outline-none transition-all text-xs font-medium cursor-pointer"
            >
              {projectTypes.map((type, idx) => (
                <option key={idx} value={type} className="bg-[#030712] text-white">
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-[9px] font-mono font-bold text-neutral-500 uppercase tracking-wider mb-1.5">
              Message
            </label>
            <textarea
              rows={4}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Describe your workflows or automation challenge..."
              className="w-full px-4 py-3 rounded-xl border border-white/5 bg-[#030712]/50 text-white placeholder-neutral-600 focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.1)] outline-none transition-all text-xs font-medium resize-none"
            />
          </div>

          {/* Action button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-1.5 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 text-white font-bold text-[10px] tracking-wider uppercase transition-all cursor-pointer shadow-md"
          >
            {isSubmitting ? (
              "Transmitting..."
            ) : (
              <>
                Send Message
                <Send className="h-3 w-3" />
              </>
            )}
          </button>
        </form>

        {/* Success Alert */}
        <AnimatePresence>
          {submitSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute inset-x-6 bottom-6 p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 flex items-center gap-3"
            >
              <div className="h-5 w-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                <Check className="h-3 w-3 text-emerald-400" />
              </div>
              <div className="text-[10px]">
                <span className="block font-bold uppercase tracking-wider">Transmission Complete</span>
                <span className="block opacity-85 mt-0.5">Thank you, your message was sent.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Direct Contact Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <a
          href="tel:+918469159877"
          className="flex items-center gap-3 p-4 rounded-xl glass-panel hover:bg-white/5 border border-white/5 transition-colors group"
        >
          <div className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-blue-500/30 transition-colors">
            <Phone className="h-3.5 w-3.5 text-blue-400" />
          </div>
          <div>
            <span className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Phone</span>
            <span className="block text-xs font-semibold text-white">+91 84691 59877</span>
          </div>
        </a>

        <a
          href="https://www.davlabs.in"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-4 rounded-xl glass-panel hover:bg-white/5 border border-white/5 transition-colors group"
        >
          <div className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-purple-500/30 transition-colors">
            <Globe className="h-3.5 w-3.5 text-purple-400" />
          </div>
          <div>
            <span className="block text-[8px] font-mono text-neutral-500 uppercase tracking-wider">Web Portal</span>
            <span className="block text-xs font-semibold text-white">www.davlabs.in</span>
          </div>
        </a>
      </div>

    </div>
  );
}
