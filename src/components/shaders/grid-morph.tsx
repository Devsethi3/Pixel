"use client";

import { useEffect, useState } from "react";
import { GrainGradient } from "@paper-design/shaders-react";
import { cn } from "@/lib/utils";

interface GridMorphProps {
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  intensity?: number;
  "data-quality"?: "high" | "medium" | "low";
  "data-reduce-animation"?: boolean;
  "data-reduced-quality"?: boolean;
}

export default function GridMorph({
  children,
  className,
  speed = 0.12,
  intensity = 0.18,
  "data-quality": qualityLevel = "high",
  "data-reduce-animation": reduceAnimation = false,
  "data-reduced-quality": reducedQuality = false,
}: GridMorphProps) {
  // Adaptive parameters based on device quality
  const adaptiveSpeed = reduceAnimation ? speed * 0.6 : speed;
  const adaptiveIntensity =
    qualityLevel === "low" ? intensity * 0.7 : intensity;
  const adaptiveScale =
    reducedQuality || qualityLevel === "low" ? 0.35 : 0.55;
  const adaptiveNoise =
    qualityLevel === "low" ? 0.05 : 0.1;

  return (
    <div
      className={cn("relative overflow-hidden w-full h-full", className)}
      style={{ position: "relative" }}
    >
      <GrainGradient
        colors={["#4F46E5", "#7C3AED", "#C026D3"]}
        colorBack="#00000000"
        speed={adaptiveSpeed}
        scale={adaptiveScale}
        rotation={150}
        offsetX={-0.1}
        offsetY={0.2}
        softness={0.75}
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
