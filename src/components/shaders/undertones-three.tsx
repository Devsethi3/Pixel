"use client";

import { GrainGradient } from "@paper-design/shaders-react";
import { cn } from "@/lib/utils";

interface UndertonesThreeProps {
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  intensity?: number;
  // Performance hints from ShaderContainer
  "data-quality"?: "high" | "medium" | "low";
  "data-reduce-animation"?: boolean;
  "data-reduced-quality"?: boolean;
}

export default function UndertonesThree({
  children,
  className,
  speed = 0.1,
  intensity = 0.15,
  "data-quality": qualityLevel = "high",
  "data-reduce-animation": reduceAnimation = false,
  "data-reduced-quality": reducedQuality = false,
}: UndertonesThreeProps) {
  const adaptiveSpeed = reduceAnimation ? speed * 0.7 : speed;
  const adaptiveIntensity = qualityLevel === "low" ? intensity * 0.8 : intensity;
  const adaptiveScale = reducedQuality || qualityLevel === "low" ? 0.6 : 0.9;

  return (
    <div className={cn("relative overflow-hidden w-full h-full", className)}>
      <GrainGradient
        colors={["#FFFFFF", "#E0E7FF", "#C7D2FE"]}
        colorBack="#F8FAFC"
        speed={adaptiveSpeed}
        scale={adaptiveScale}
        rotation={-15}
        offsetX={-0.1}
        offsetY={0.1}
        softness={0.9}
        intensity={adaptiveIntensity}
        noise={0.1}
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
