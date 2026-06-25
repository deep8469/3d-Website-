"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroLoader from "@/components/IntroLoader";
import dynamic from "next/dynamic";
const ThreeCanvas = dynamic(() => import("@/components/three-canvas"), { ssr: false });
import PanelWrapper from "@/components/panel-wrapper";
import CustomCursor from "@/components/custom-cursor";
import AboutSection from "@/components/sections/about";
import ServicesSection from "@/components/sections/services";
import ProjectsSection from "@/components/sections/projects";
import DavlabsSection from "@/components/sections/davlabs";
import ContactSection from "@/components/sections/contact";

type Panel = "about" | "services" | "projects" | "davlabs" | "contact" | "youtube" | "github" | "linkedin" | null;

// Panels are conditionally rendered in render rather than dynamic lookup to ensure correct typing

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  const [activePanel, setActivePanel] = useState<Panel>(null);
  const [mode] = useState<"directory" | "channel">("directory");

  const handleSelectPanel = useCallback(
    (panel: "about" | "services" | "projects" | "davlabs" | "contact" | "youtube" | "github" | "linkedin") => {
      if (panel === "github") { window.open("https://github.com", "_blank"); return; }
      if (panel === "linkedin") { window.open("https://linkedin.com", "_blank"); return; }
      if (panel === "youtube") { window.open("https://www.youtube.com/channel/UCmO0k61bN7fG3VgjcD3BKGw", "_blank"); return; }
      setActivePanel(panel);
    },
    []
  );

  const handleClosePanel = useCallback(() => setActivePanel(null), []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <CustomCursor />

      {/* Intro Loader — shown until user clicks START */}
      <AnimatePresence>
        {!introComplete && (
          <IntroLoader
            onComplete={() => {
              sessionStorage.setItem("portfolio_started", "true");
              setIntroComplete(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Main 3D Site — fades in after intro */}
      <AnimatePresence>
        {introComplete && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <ThreeCanvas
              isStarted={true}
              onSelectPanel={handleSelectPanel}
              mode={mode}
            />

            {/* Slide-in panel drawer */}
            <AnimatePresence mode="wait">
              {activePanel === "about" && (
                <PanelWrapper
                  isOpen={true}
                  onClose={handleClosePanel}
                  title="Who is Deep Mistry Creation?"
                  num="01"
                >
                  <AboutSection onPlayYoutube={() => handleSelectPanel("youtube")} />
                </PanelWrapper>
              )}

              {activePanel === "services" && (
                <PanelWrapper
                  isOpen={true}
                  onClose={handleClosePanel}
                  title="Services & Offerings"
                  num="02"
                >
                  <ServicesSection />
                </PanelWrapper>
              )}

              {activePanel === "projects" && (
                <PanelWrapper
                  isOpen={true}
                  onClose={handleClosePanel}
                  title="Featured Project Logs"
                  num="03"
                >
                  <ProjectsSection />
                </PanelWrapper>
              )}

              {activePanel === "davlabs" && (
                <PanelWrapper
                  isOpen={true}
                  onClose={handleClosePanel}
                  title="DAVLABS Solutions"
                  num="04"
                >
                  <DavlabsSection />
                </PanelWrapper>
              )}

              {activePanel === "contact" && (
                <PanelWrapper
                  isOpen={true}
                  onClose={handleClosePanel}
                  title="Establish Connection"
                  num="05"
                >
                  <ContactSection />
                </PanelWrapper>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
