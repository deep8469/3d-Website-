"use client";

import { useEffect, useState, useRef } from "react";
import { Terminal, Shield, Cpu } from "lucide-react";

interface LogEntry {
  id: string;
  timestamp: string;
  text: string;
  type: "sys" | "user" | "warn" | "success";
}

export default function SystemTerminal() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const addLog = (text: string, type: LogEntry["type"] = "sys") => {
    const time = new Date().toLocaleTimeString();
    const newEntry: LogEntry = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: time,
      text,
      type,
    };
    setLogs((prev) => [...prev.slice(-30), newEntry]); // Keep last 30 logs
  };

  useEffect(() => {
    // Initial boot sequence
    const bootSequence = [
      { text: "Initializing Davlabs Core HUD v1.02...", delay: 200, type: "sys" },
      { text: "Kernel: Secure connection handshake complete.", delay: 600, type: "sys" },
      { text: "3D Diorama Matrix: Connected.", delay: 1000, type: "success" },
      { text: "Weather Engine: Neon Rain Module ONLINE.", delay: 1400, type: "success" },
      { text: "System State: SECURE. Awaiting user interaction.", delay: 1800, type: "warn" },
    ];

    bootSequence.forEach((item) => {
      setTimeout(() => {
        addLog(item.text, item.type as LogEntry["type"]);
      }, item.delay);
    });

    const handleHudLog = (event: Event) => {
      const customEvent = event as CustomEvent<{ text: string; type?: LogEntry["type"] }>;
      if (customEvent.detail && customEvent.detail.text) {
        addLog(customEvent.detail.text, customEvent.detail.type || "user");
      }
    };

    window.addEventListener("hud-log", handleHudLog);

    return () => {
      window.removeEventListener("hud-log", handleHudLog);
    };
  }, []);

  // Auto-scroll to bottom of logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="fixed bottom-6 left-6 z-40 w-[320px] hidden md:flex flex-col rounded-xl border border-white/10 bg-slate-950/75 backdrop-blur-md overflow-hidden shadow-[0_0_25px_rgba(0,0,0,0.7)] font-mono select-none pointer-events-auto">
      {/* Header bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/5 bg-slate-900/40">
        <div className="flex items-center gap-1.5">
          <Terminal className="h-3 w-3 text-cyan-400 animate-pulse" />
          <span className="text-[9px] font-bold tracking-widest text-cyan-400/90 uppercase">
            System Terminal
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
          <Cpu className="h-3 w-3 text-neutral-500" />
        </div>
      </div>

      {/* Log Feed */}
      <div className="h-32 overflow-y-auto p-3 text-[10px] space-y-1.5 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        {logs.map((log) => {
          let typeColor = "text-cyan-400";
          let prefix = "[SYS]";
          if (log.type === "user") {
            typeColor = "text-purple-400";
            prefix = "[USER]";
          } else if (log.type === "warn") {
            typeColor = "text-amber-400";
            prefix = "[WARN]";
          } else if (log.type === "success") {
            typeColor = "text-emerald-400";
            prefix = "[OK]";
          }

          return (
            <div key={log.id} className="flex gap-1.5 leading-relaxed tracking-wide">
              <span className="text-neutral-600 font-medium shrink-0">{log.timestamp}</span>
              <span className={`${typeColor} font-black shrink-0`}>{prefix}</span>
              <span className="text-neutral-300 font-medium">{log.text}</span>
            </div>
          );
        })}
        <div ref={logsEndRef} />
      </div>

      {/* Footer bar */}
      <div className="flex items-center justify-between px-3 py-1.5 border-t border-white/5 bg-slate-900/10 text-[8px] text-neutral-600">
        <div className="flex items-center gap-1">
          <Shield className="h-2.5 w-2.5 text-neutral-600" />
          <span>DECRYPT_MODE: ACTV</span>
        </div>
        <span>RAM: 64MB // MATRIX</span>
      </div>
    </div>
  );
}
