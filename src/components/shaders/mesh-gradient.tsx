"use client";

import { useEffect, useState } from "react";
import { GrainGradient } from "@paper-design/shaders-react";
import { cn } from "@/lib/utils";

interface MeshGradientProps {
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  intensity?: number;
  "data-quality"?: "high" | "medium" | "low";
  "data-reduce-animation"?: boolean;
  "data-reduced-quality"?: boolean;
}

export default function MeshGradient({
  children,
  className,
  speed = 0.06,
  intensity = 0.1,
  "data-quality": qualityLevel = "high",
  "data-reduce-animation": reduceAnimation = false,
  "data-reduced-quality": reducedQuality = false,
}: MeshGradientProps) {
  // Adaptive parameters based on device quality
  const adaptiveSpeed = reduceAnimation ? speed * 0.5 : speed;
  const adaptiveIntensity =
    qualityLevel === "low" ? intensity * 0.8 : intensity;
  const adaptiveScale =
    reducedQuality || qualityLevel === "low" ? 0.6 : 0.85;
  const adaptiveNoise =
    qualityLevel === "low" ? 0.1 : 0.18;

  return (
    <div
      className={cn("relative overflow-hidden w-full h-full", className)}
      style={{ position: "relative" }}
    >
      <GrainGradient
        colors={["#FF0080", "#7928CA", "#0070F3"]}
        colorBack="#00000000"
        speed={adaptiveSpeed}
        scale={adaptiveScale}
        rotation={0}
        offsetX={0}
        offsetY={0}
        softness={0.9}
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
