"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkDevice = () => {
      const mobile =
        window.matchMedia("(max-width: 768px)").matches ||
        ("ontouchstart" in window) ||
        navigator.maxTouchPoints > 0;
      setIsMobile(mobile);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    if (isMobile) {
      return () => {
        window.removeEventListener("resize", checkDevice);
      };
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        // Center the 300px glow circle over the mouse coordinates
        cursorRef.current.style.transform = `translate3d(${e.clientX - 150}px, ${e.clientY - 150}px, 0)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed top-0 left-0 z-40 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12)_0%,rgba(168,85,247,0.05)_50%,transparent_100%)] blur-[40px] will-change-transform transition-transform duration-[600ms] ease-[cubic-bezier(0.1,0.8,0.2,1)]"
    />
  );
}
