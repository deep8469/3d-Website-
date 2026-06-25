"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import CustomCursor from "@/components/custom-cursor";
import PanelWrapper from "@/components/panel-wrapper";
import Header from "@/components/Header";
import SpaceSwitcher from "@/components/space-switcher";
import SystemTerminal from "@/components/system-terminal";

// Section Components
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import ServicesSection from "@/components/sections/services";
import ProjectsSection from "@/components/sections/projects";
import DavlabsSection from "@/components/sections/davlabs";
import ContactSection from "@/components/sections/contact";

export default function DirectoryPage() {
  const router = useRouter();
  const [isAuthorized] = useState(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("portfolio_started") === "true";
    }
    return false;
  });
  const [activePanel, setActivePanel] = useState<
    "about" | "services" | "projects" | "davlabs" | "contact" | null
  >(null);

  // Security check: If they haven't run the cinematic loader, boot them to root
  useEffect(() => {
    if (!isAuthorized) {
      router.replace("/");
    }
  }, [isAuthorized, router]);

  // Disable browser scrolling completely
  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.body.style.height = "100vh";
    return () => {
      document.body.style.overflow = "unset";
      document.body.style.height = "unset";
    };
  }, []);

  const handleSelectPanel = (
    panel: "about" | "services" | "projects" | "davlabs" | "contact" | "youtube" | "github" | "linkedin" | null
  ) => {
    if (panel) {
      window.dispatchEvent(
        new CustomEvent("hud-log", {
          detail: {
            text: `Engaged panel connection: ${panel.toUpperCase()}`,
            type: panel === "youtube" || panel === "github" || panel === "linkedin" ? "warn" : "user"
          }
        })
      );
    } else {
      window.dispatchEvent(
        new CustomEvent("hud-log", {
          detail: {
            text: "Returning to main orbital workspace.",
            type: "sys"
          }
        })
      );
    }

    if (panel === "youtube") {
      window.open("https://www.youtube.com/channel/UCmO0k61bN7fG3VgjcD3BKGw", "_blank");
    } else if (panel === "github") {
      window.open("https://github.com", "_blank");
    } else if (panel === "linkedin") {
      window.open("https://linkedin.com", "_blank");
    } else if (panel === null || panel === "about" || panel === "services" || panel === "projects" || panel === "davlabs" || panel === "contact") {
      setActivePanel(panel);
    }
  };

  if (!isAuthorized) {
    return (
      <div className="h-screen w-screen bg-[#020617] flex items-center justify-center font-mono text-neutral-500 text-xs uppercase tracking-widest">
        Booting Space Directory...
      </div>
    );
  }

  return (
    <>
      <CustomCursor />
      
      {/* Header Navigation */}
      <Header onSelectPanel={handleSelectPanel} />
      
      {/* Space Switcher */}
      <SpaceSwitcher currentSpace="directory" />

      <div className="relative h-screen w-screen bg-[#020617] text-white overflow-hidden flex flex-col">
        {/* Viewport Workspace - Directory Mode */}
        <main className="flex-grow h-full w-full relative">
          <HeroSection isStarted={true} onSelectPanel={handleSelectPanel} mode="directory" />
        </main>

        {/* Backdrop click overlay */}
        <AnimatePresence>
          {activePanel && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePanel(null)}
              className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px] cursor-pointer"
            />
          )}
        </AnimatePresence>

        {/* Slide-over Panel Drawers */}
        <AnimatePresence mode="wait">
          {activePanel === "about" && (
            <PanelWrapper
              key="about-panel"
              isOpen={true}
              onClose={() => setActivePanel(null)}
              title="Who is Deep Mistry Creation?"
              num="01"
            >
              <AboutSection onPlayYoutube={() => handleSelectPanel("youtube")} />
            </PanelWrapper>
          )}

          {activePanel === "services" && (
            <PanelWrapper
              key="services-panel"
              isOpen={true}
              onClose={() => setActivePanel(null)}
              title="Services & Offerings"
              num="02"
            >
              <ServicesSection />
            </PanelWrapper>
          )}

          {activePanel === "projects" && (
            <PanelWrapper
              key="projects-panel"
              isOpen={true}
              onClose={() => setActivePanel(null)}
              title="Featured Project Logs"
              num="03"
            >
              <ProjectsSection />
            </PanelWrapper>
          )}

          {activePanel === "davlabs" && (
            <PanelWrapper
              key="davlabs-panel"
              isOpen={true}
              onClose={() => setActivePanel(null)}
              title="DAVLABS Solutions"
              num="04"
            >
              <DavlabsSection />
            </PanelWrapper>
          )}

          {activePanel === "contact" && (
            <PanelWrapper
              key="contact-panel"
              isOpen={true}
              onClose={() => setActivePanel(null)}
              title="Establish Connection"
              num="05"
            >
              <ContactSection />
            </PanelWrapper>
          )}
        </AnimatePresence>
      </div>

      {/* System Terminal overlay */}
      <SystemTerminal />
    </>
  );
}
