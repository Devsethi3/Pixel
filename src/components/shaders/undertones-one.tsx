"use client";

import { GrainGradient } from "@paper-design/shaders-react";
import { cn } from "@/lib/utils";

interface UndertonesOneProps {
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  intensity?: number;
  // Performance hints from ShaderContainer
  "data-quality"?: "high" | "medium" | "low";
  "data-reduce-animation"?: boolean;
  "data-reduced-quality"?: boolean;
}

export default function UndertonesOne({
  children,
  className,
  speed = 0.2,
  intensity = 0.25,
  "data-quality": qualityLevel = "high",
  "data-reduce-animation": reduceAnimation = false,
  "data-reduced-quality": reducedQuality = false,
}: UndertonesOneProps) {
  const adaptiveSpeed = reduceAnimation ? speed * 0.5 : speed;
  const adaptiveIntensity =
    qualityLevel === "low" ? intensity * 0.6 : intensity;
  const adaptiveScale = reducedQuality || qualityLevel === "low" ? 0.5 : 0.8;

  return (
    <div className={cn("relative overflow-hidden w-full h-full", className)}>
      <GrainGradient
        colors={["#00FF88", "#8B5CF6", "#EC4899"]}
        colorBack="#000000"
        speed={adaptiveSpeed}
        scale={adaptiveScale}
        rotation={135}
        offsetX={0.2}
        offsetY={-0.1}
        softness={0.5}
        intensity={adaptiveIntensity}
        noise={0.2}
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
