"use client";

import React, { useMemo, useEffect, useState, useRef } from "react";
import { useShaderLazyLoad } from "@/hooks/use-shader-lazy-load";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface ShaderContainerProps {
  children: React.ReactNode;
  className?: string;
  fallback?: React.ReactNode;
  animationDelay?: number;
}

/**
 * High-performance wrapper for shader components that implements:
 * - Lazy loading (defers rendering until in viewport)
 * - Device-aware quality adaptation
 * - Smooth fallback states
 * - Optimized animation performance
 * - Robust sizing handling to prevent partial rendering
 */
export function ShaderContainer({
  children,
  className,
  fallback,
  animationDelay = 0,
}: ShaderContainerProps) {
  const {
    shouldRender: initialShouldRender,
    isVisible,
    isLoading: isLazyLoading,
    ref,
    qualityLevel,
    reduceAnimation,
    reducedQuality,
  } = useShaderLazyLoad({
    threshold: 0.1,
    rootMargin: "200px", // Increased margin for smoother entry
  });

  const [isSizeStable, setIsSizeStable] = useState(false);
  const sizeCheckRef = useRef<number>(0);

  // Ensure the container has a valid size before rendering the shader
  // This prevents the "10% rendering" bug where WebGL initializes with wrong dimensions
  useEffect(() => {
    if (!initialShouldRender || !ref.current) return;

    const checkSize = () => {
      if (ref.current) {
        const { width, height } = ref.current.getBoundingClientRect();
        if (width > 0 && height > 0) {
          setIsSizeStable(true);
          return;
        }
      }
      sizeCheckRef.current = requestAnimationFrame(checkSize);
    };

    checkSize();
    return () => cancelAnimationFrame(sizeCheckRef.current);
  }, [initialShouldRender, ref]);

  const shouldActuallyRender = initialShouldRender && isSizeStable;

  // Memoize quality-reduced children to avoid unnecessary re-renders
  const renderedChildren = useMemo(() => {
    if (!shouldActuallyRender) {
      return null;
    }

    return React.cloneElement(children as React.ReactElement, {
      // Pass performance hints to shader components
      "data-quality": qualityLevel,
      "data-reduce-animation": reduceAnimation,
      "data-reduced-quality": reducedQuality,
    } as any);
  }, [shouldActuallyRender, children, qualityLevel, reduceAnimation, reducedQuality]);

  return (
    <div
      ref={ref}
      className={cn("relative w-full overflow-hidden", className)}
      data-visible={isVisible}
      data-loaded={shouldActuallyRender}
    >
      <AnimatePresence mode="wait">
        {/* Fallback placeholder while loading or waiting for size stability */}
        {!shouldActuallyRender ? (
          <motion.div
            key="fallback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-10"
          >
            {fallback}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Actual shader content */}
      <div className="h-full w-full">
        {shouldActuallyRender ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full"
            transition={{
              duration: 0.4,
              delay: animationDelay,
              ease: "easeOut",
            }}
          >
            {renderedChildren}
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
