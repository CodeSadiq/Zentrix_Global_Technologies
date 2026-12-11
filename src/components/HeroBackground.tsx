"use client";

import React, { useEffect, useRef } from "react";

export function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = containerRef.current?.closest("section");
    const layer = layerRef.current;
    if (!section || !layer) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frameId = 0;

    const applyTransform = (tx: number, ty: number, scale: number) => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        layer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(
          2
        )}px, 0) scale(${scale})`;
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      // Normalized [-0.5, 0.5] from center; negate so left/top cursor slides bg right/down
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      const tx = -nx * 28;
      const ty = -ny * 20;
      applyTransform(tx, ty, 1.05);
    };

    const handlePointerLeave = () => {
      applyTransform(0, 0, 1);
    };

    section.addEventListener("pointermove", handlePointerMove, { passive: true });
    section.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(frameId);
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[var(--bg)]"
    >
      {/* Stationary bottom dissolve mask so moving background stays cleanly blended */}
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.58) 80%, rgba(0,0,0,0) 98%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0.58) 80%, rgba(0,0,0,0) 98%)",
        }}
      >
        <div
          ref={layerRef}
          className="h-full w-full will-change-transform transition-transform duration-500 ease-out"
        >
          {/* Light mode sage architectural hero background */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-bg-sage.jpg"
            alt=""
            className="show-in-light h-full w-full object-cover object-center opacity-95 sm:object-right"
          />
          {/* Dark mode background */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-bg-dark-v3.jpg"
            alt=""
            className="show-in-dark h-full w-full object-cover object-center opacity-95 sm:object-right"
          />
        </div>
      </div>

      {/* Mobile subtle readability scrim */}
      <div
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(to bottom, transparent 20%, var(--bg) 95%)",
          opacity: 0.45,
        }}
      />
      {/* Dark-mode blue-violet atmospheric accent */}
      <div
        className="show-in-dark absolute -top-24 right-0 h-[90%] w-[70%]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(23,107,255,0.22), transparent)",
        }}
      />
    </div>
  );
}
