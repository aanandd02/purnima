"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glowColor?: "gold" | "rose";
  delay?: number;
}

export function GlassCard({
  children,
  className,
  hoverEffect = true,
  glowColor = "gold",
  delay = 0,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const glowStyles = {
    gold: "hover:shadow-[0_12px_36px_rgba(212,175,55,0.16)]",
    rose: "hover:shadow-[0_12px_36px_rgba(232,180,184,0.16)]",
  };

  const borderHover = {
    gold: "hover:border-gold/30",
    rose: "hover:border-rose-gold/30",
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={hoverEffect ? handleMouseMove : undefined}
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        hoverEffect
          ? {
              y: -4,
              scale: 1.01,
              transition: { type: "spring", stiffness: 280, damping: 22 },
            }
          : undefined
      }
      className={cn(
        "glass spotlight-card rounded-2xl p-3.5 sm:p-4 transition-[border-color,box-shadow] duration-500",
        hoverEffect && glowStyles[glowColor],
        hoverEffect && borderHover[glowColor],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
