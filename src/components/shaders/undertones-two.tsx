"use client";

import { GrainGradient } from "@paper-design/shaders-react";
import { cn } from "@/lib/utils";

interface UndertonesTwoProps {
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  intensity?: number;
  // Performance hints from ShaderContainer
  "data-quality"?: "high" | "medium" | "low";
  "data-reduce-animation"?: boolean;
  "data-reduced-quality"?: boolean;
}

export default function UndertonesTwo({
  children,
  className,
  speed = 0.15,
  intensity = 0.2,
  "data-quality": qualityLevel = "high",
  "data-reduce-animation": reduceAnimation = false,
  "data-reduced-quality": reducedQuality = false,
}: UndertonesTwoProps) {
  const adaptiveSpeed = reduceAnimation ? speed * 0.6 : speed;
  const adaptiveIntensity = qualityLevel === "low" ? intensity * 0.7 : intensity;
  const adaptiveScale = reducedQuality || qualityLevel === "low" ? 0.4 : 0.6;

  return (
    <div className={cn("relative overflow-hidden w-full h-full", className)}>
      <GrainGradient
        colors={["#F59E0B", "#FFFFFF", "#FB923C"]}
        colorBack="#000000"
        speed={adaptiveSpeed}
        scale={adaptiveScale}
        rotation={45}
        offsetX={0}
        offsetY={0}
        softness={0.8}
        intensity={adaptiveIntensity}
        noise={0.15}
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
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
