"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Projects", id: "projects" },
  { name: "DAVLABS", id: "davlabs" },
  { name: "Contact", id: "contact" },
];

interface NavbarProps {
  onSelectPanel: (panel: "about" | "services" | "projects" | "davlabs" | "contact" | null) => void;
  activePanel: string | null;
}

export default function Navbar({ onSelectPanel, activePanel }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    if (id === "home") {
      onSelectPanel(null);
    } else if (id === "about" || id === "services" || id === "projects" || id === "davlabs" || id === "contact") {
      onSelectPanel(id);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-40 py-4 bg-[#030712]/45 backdrop-blur-md border-b border-white/5 select-none"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="group flex items-center gap-2 font-mono text-xl font-bold tracking-widest text-white cursor-pointer"
          >
            <span className="relative overflow-hidden inline-block px-2 py-1 rounded bg-white/5 border border-white/10 group-hover:border-blue-500 transition-colors">
              DM
            </span>
            <span className="opacity-70 group-hover:opacity-100 transition-opacity">
              Mistry
            </span>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = item.id === "home" ? activePanel === null : activePanel === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`relative text-xs font-semibold tracking-widest uppercase cursor-pointer py-1.5 transition-all duration-300 ${
                        isActive
                          ? "text-white text-shadow-glow"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      {item.name}
                      {isActive && (
                        <motion.div
                          layoutId="activeNavLine"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 to-purple-500"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              onClick={() => handleNavClick("contact")}
              className="group flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 hover:border-blue-500/50 hover:bg-white/10 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300"
            >
              Get In Touch
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </nav>

          {/* Mobile Hamburguer Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-full hover:bg-white/5 text-white/80 hover:text-white transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 md:hidden bg-[#030712]/98 backdrop-blur-xl flex flex-col justify-center items-center select-none"
          >
            <ul className="flex flex-col items-center gap-6">
              {navItems.map((item) => {
                const isActive = item.id === "home" ? activePanel === null : activePanel === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`text-2xl font-semibold tracking-widest uppercase cursor-pointer transition-colors ${
                        isActive
                          ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      {item.name}
                    </button>
                  </motion.li>
                );
              })}
              <motion.li
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="mt-4"
              >
                <button
                  onClick={() => handleNavClick("contact")}
                  className="flex items-center gap-1.5 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-blue-500/20"
                >
                  Get In Touch
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
