"use client";

import { useEffect, useState } from "react";
import { GrainGradient } from "@paper-design/shaders-react";
import { cn } from "@/lib/utils";

interface CosmicDustProps {
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  intensity?: number;
  "data-quality"?: "high" | "medium" | "low";
  "data-reduce-animation"?: boolean;
  "data-reduced-quality"?: boolean;
}

export default function CosmicDust({
  children,
  className,
  speed = 0.08,
  intensity = 0.12,
  "data-quality": qualityLevel = "high",
  "data-reduce-animation": reduceAnimation = false,
  "data-reduced-quality": reducedQuality = false,
}: CosmicDustProps) {
  // Adaptive parameters based on device quality
  const adaptiveSpeed = reduceAnimation ? speed * 0.5 : speed;
  const adaptiveIntensity =
    qualityLevel === "low" ? intensity * 0.6 : intensity;
  const adaptiveScale =
    reducedQuality || qualityLevel === "low" ? 0.5 : 0.75;
  const adaptiveNoise =
    qualityLevel === "low" ? 0.25 : 0.45;

  return (
    <div
      className={cn("relative overflow-hidden w-full h-full", className)}
      style={{ position: "relative" }}
    >
      <GrainGradient
        colors={["#1E1B4B", "#312E81", "#4338CA"]}
        colorBack="#020617"
        speed={adaptiveSpeed}
        scale={adaptiveScale}
        rotation={210}
        offsetX={0.15}
        offsetY={-0.1}
        softness={0.85}
        intensity={adaptiveIntensity}
        noise={adaptiveNoise}
        shape="wave"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
