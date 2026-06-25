"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CustomCursor from "@/components/custom-cursor";
import Header from "@/components/Header";
import SpaceSwitcher from "@/components/space-switcher";
import SystemTerminal from "@/components/system-terminal";

// Section Components
import HeroSection from "@/components/sections/hero";

export default function ChannelPage() {
  const router = useRouter();
  const [isAuthorized] = useState(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("portfolio_started") === "true";
    }
    return false;
  });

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
            text: `Initiated channel sync: ${panel.toUpperCase()}`,
            type: "warn"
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
    }
  };

  if (!isAuthorized) {
    return (
      <div className="h-screen w-screen bg-[#020617] flex items-center justify-center font-mono text-neutral-500 text-xs uppercase tracking-widest">
        Booting Space Channels...
      </div>
    );
  }

  return (
    <>
      <CustomCursor />
      
      {/* Header Navigation */}
      <Header onSelectPanel={handleSelectPanel} />

      {/* Space Switcher */}
      <SpaceSwitcher currentSpace="channel" />

      <div className="relative h-screen w-screen bg-[#020617] text-white overflow-hidden flex flex-col">
        {/* Viewport Workspace - Channel Mode */}
        <main className="flex-grow h-full w-full relative">
          <HeroSection isStarted={true} onSelectPanel={handleSelectPanel} mode="channel" />
        </main>
      </div>

      {/* System Terminal overlay */}
      <SystemTerminal />
    </>
  );
}
