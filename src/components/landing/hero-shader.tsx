"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, memo, useMemo } from "react";

// Dynamically import the shader with a stable reference
const GrainGradientShader = dynamic(
  () =>
    import("@paper-design/shaders-react").then((mod) => ({
      default: mod.GrainGradient,
    })),
  { ssr: false }
);

const SHADER_CONFIG = {
  colors: ["#00FF88", "#7B2FFF", "#00BBFF"] as [string, string, string],
  colorBack: "#00000000",
  speed: 0.1,
  scale: 0.65,
  rotation: -90,
  offsetX: 0.15,
  offsetY: 0.1,
  softness: 0.6,
  intensity: 0.22,
  noise: 0.24,
  shape: "wave" as const,
} as const;

const SHADER_STYLE: React.CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  zIndex: 0,
  pointerEvents: "none",
};

/**
 * Optimized Hero Shader Background.
 * - Uses memoization to prevent unnecessary re-renders.
 * - Maintains a single instance of the shader across route changes.
 */
export const HeroShaderBackground = memo(function HeroShaderBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const config = useMemo(() => SHADER_CONFIG, []);
  const style = useMemo(() => SHADER_STYLE, []);

  if (!mounted) {
    return <div className="absolute inset-0 bg-black z-0" />;
  }

  return <GrainGradientShader {...config} style={style} />;
});
