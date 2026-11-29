"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  // Smooth spring ring & slower ambient glow (zero React re-renders on move)
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  const glowX = useSpring(mouseX, { stiffness: 90, damping: 22, mass: 0.8 });
  const glowY = useSpring(mouseY, { stiffness: 90, damping: 22, mass: 0.8 });

  useEffect(() => {
    const check = () => {
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setEnabled(finePointer && !reducedMotion && window.innerWidth >= 768);
    };

    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest?.("[data-cursor]") as HTMLElement | null;
      const label = cursorEl?.getAttribute("data-cursor") ?? null;
      setCursorLabel((prev) => (prev === label ? prev : label));

      const interactive = Boolean(
        cursorEl || target?.closest?.("a, button, [role='button']")
      );
      setIsHoveringInteractive((prev) =>
        prev === interactive ? prev : interactive
      );
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[95]" aria-hidden="true">
      {/* Ambient large golden aura */}
      <motion.div
        className="fixed top-0 left-0 w-[340px] h-[340px] -ml-[170px] -mt-[170px] rounded-full"
        style={{
          x: glowX,
          y: glowY,
          background:
            "radial-gradient(circle, rgba(212,175,55,0.09) 0%, rgba(232,180,184,0.04) 42%, transparent 72%)",
        }}
      />

      {/* Magnetic outer ring */}
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,margin,border-color,background-color] duration-200"
        style={{
          x: ringX,
          y: ringY,
          width: cursorLabel ? 64 : isHoveringInteractive ? 44 : 30,
          height: cursorLabel ? 64 : isHoveringInteractive ? 44 : 30,
          marginLeft: cursorLabel ? -32 : isHoveringInteractive ? -22 : -15,
          marginTop: cursorLabel ? -32 : isHoveringInteractive ? -22 : -15,
          borderColor: cursorLabel
            ? "rgba(212,175,55,0.75)"
            : isHoveringInteractive
              ? "rgba(232,180,184,0.6)"
              : "rgba(212,175,55,0.35)",
          backgroundColor: cursorLabel
            ? "rgba(10,12,18,0.72)"
            : "transparent",
          backdropFilter: cursorLabel ? "blur(6px)" : "none",
        }}
      >
        {cursorLabel && (
          <span className="text-[10px] font-body uppercase tracking-[0.18em] text-gold font-medium">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {/* Crisp inner pinpoint */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]"
        style={{ x: mouseX, y: mouseY }}
      />
    </div>
  );
}
