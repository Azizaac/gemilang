"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SubtleParallaxProps {
  children: React.ReactNode;
  className?: string;
}

export function SubtleParallax({ children, className }: SubtleParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (isReduced || !isDesktop) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const viewportH = window.innerHeight;
      if (rect.bottom < 0 || rect.top > viewportH) return;

      const progress =
        (viewportH - rect.top) / (viewportH + rect.height) - 0.5;
      const translateY = Math.max(-16, Math.min(16, progress * 32));
      inner.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(1.04)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      inner.style.transform = "";
    };
  }, []);

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <div
        ref={innerRef}
        className="h-full w-full will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
