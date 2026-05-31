"use client";

import { useEffect, useState } from "react";
import { GrainGradient } from "@paper-design/shaders-react";
import { cn } from "@/lib/utils";

interface AuroraDreamProps {
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  intensity?: number;
  "data-quality"?: "high" | "medium" | "low";
  "data-reduce-animation"?: boolean;
  "data-reduced-quality"?: boolean;
}

export default function AuroraDream({
  children,
  className,
  speed = 0.1,
  intensity = 0.15,
  "data-quality": qualityLevel = "high",
  "data-reduce-animation": reduceAnimation = false,
  "data-reduced-quality": reducedQuality = false,
}: AuroraDreamProps) {
  // Adaptive parameters based on device quality
  const adaptiveSpeed = reduceAnimation ? speed * 0.7 : speed;
  const adaptiveIntensity =
    qualityLevel === "low" ? intensity * 0.75 : intensity;
  const adaptiveScale =
    reducedQuality || qualityLevel === "low" ? 0.45 : 0.65;
  const adaptiveNoise =
    qualityLevel === "low" ? 0.12 : 0.22;

  return (
    <div
      className={cn("relative overflow-hidden w-full h-full", className)}
      style={{ position: "relative" }}
    >
      <GrainGradient
        colors={["#10B981", "#3B82F6", "#8B5CF6"]}
        colorBack="#001A1A"
        speed={adaptiveSpeed}
        scale={adaptiveScale}
        rotation={120}
        offsetX={-0.1}
        offsetY={0.15}
        softness={0.7}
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
