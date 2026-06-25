"use client";

import Spline from "@splinetool/react-spline";

interface Hero3DProps {
  sceneUrl?: string;
}

// Loads the 3D scene file locally from public/scene.splinecode to support offline mode
export default function Hero3D({ 
  sceneUrl = "/scene.splinecode" 
}: Hero3DProps) {
  return (
    <div className="absolute inset-0 h-full w-full bg-[#020617] overflow-hidden flex items-center justify-center z-0">
      <Spline scene={sceneUrl} />
    </div>
  );
}

