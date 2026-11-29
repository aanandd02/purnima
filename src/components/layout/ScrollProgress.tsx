"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[70] bg-white/5 pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full origin-left relative"
        style={{
          scaleX,
          background:
            "linear-gradient(90deg, #d4af37 0%, #f8e8a6 50%, #e8b4b8 100%)",
          boxShadow: "0 0 12px rgba(212, 175, 55, 0.55)",
        }}
      />
    </div>
  );
}
