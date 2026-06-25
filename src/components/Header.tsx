"use client";

import { Terminal } from "lucide-react";

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
);
const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
);
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);

interface HeaderProps {
  onSelectPanel?: (
    panel: "about" | "services" | "projects" | "davlabs" | "contact" | "youtube" | "github" | "linkedin" | null
  ) => void;
}

export default function Header({ onSelectPanel }: HeaderProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavClick = (id: "about" | "services" | "projects" | "contact") => {
    if (onSelectPanel) {
      onSelectPanel(id);
    } else {
      scrollToSection(id);
    }
  };

  const socials = [
    {
      icon: YoutubeIcon,
      url: "https://www.youtube.com/channel/UCmO0k61bN7fG3VgjcD3BKGw",
      color: "text-red-500 border-red-500/25 bg-red-500/5 hover:text-red-400 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:border-red-500/50 hover:bg-red-500/10",
      label: "YouTube",
    },
    {
      icon: GithubIcon,
      url: "https://github.com",
      color: "hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] border-white/10 hover:border-white/30",
      label: "GitHub",
    },
    {
      icon: LinkedinIcon,
      url: "https://linkedin.com",
      color: "hover:text-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] border-blue-500/10 hover:border-blue-500/30",
      label: "LinkedIn",
    },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 py-4 md:px-12 flex items-center justify-between select-none pointer-events-auto bg-slate-950/20 backdrop-blur-md border-b border-white/5">
      
      {/* Left: Brand Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <Terminal className="h-4 w-4 text-blue-400" />
        <span className="text-xs font-mono font-black uppercase tracking-widest text-white">
          DEEP MISTRY CREATION
        </span>
      </div>

      {/* Center: Scroll Navigation Links */}
      <nav className="hidden md:flex items-center gap-6 font-mono text-[10px] font-bold tracking-wider text-neutral-400">
        <button
          onClick={() => handleNavClick("about")}
          className="hover:text-white transition-colors cursor-pointer"
        >
          ABOUT
        </button>
        <button
          onClick={() => handleNavClick("services")}
          className="hover:text-white transition-colors cursor-pointer"
        >
          SERVICES
        </button>
        <button
          onClick={() => handleNavClick("projects")}
          className="hover:text-white transition-colors cursor-pointer"
        >
          PROJECTS
        </button>
        <button
          onClick={() => handleNavClick("contact")}
          className="hover:text-white transition-colors cursor-pointer"
        >
          CONTACT
        </button>
        <a
          href="https://www.youtube.com/channel/UCmO0k61bN7fG3VgjcD3BKGw"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1 rounded bg-red-600/10 hover:bg-red-600/20 border border-red-500/20 hover:border-red-500/40 text-red-400 hover:text-red-300 font-bold transition-all duration-300 cursor-pointer shadow-[0_0_10px_rgba(239,68,68,0.1)] hover:shadow-[0_0_15px_rgba(239,68,68,0.25)]"
        >
          YOUTUBE
        </a>
      </nav>

      {/* Right: Grouped Social Links */}
      <div className="flex items-center gap-2">
        {socials.map((social, idx) => {
          const Icon = social.icon;
          return (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`h-9 w-9 rounded-xl bg-white/5 border flex items-center justify-center text-neutral-400 transition-all duration-300 ${social.color}`}
              aria-label={social.label}
            >
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
      </div>

    </header>
  );
}
