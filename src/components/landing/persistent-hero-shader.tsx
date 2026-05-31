"use client";

import { usePathname } from "next/navigation";
import { HeroShaderBackground } from "@/components/landing/hero-shader";
import { memo, useMemo } from "react";

export const PersistentHeroShader = memo(function PersistentHeroShader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Stabilize the shader element to prevent any possible re-mounts or re-renders
  // when PersistentHeroShader re-renders due to route changes.
  const shader = useMemo(() => <HeroShaderBackground />, []);

  return (
    <div 
      className="absolute top-0 left-0 w-full h-svh z-0 pointer-events-none transition-opacity duration-700"
      style={{ 
        opacity: isHome ? 1 : 0,
        visibility: isHome ? "visible" : "hidden"
      }}
    >
      {shader}
    </div>
  );
});
