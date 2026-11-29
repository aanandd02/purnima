"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { AnimatedText } from "@/components/ui/AnimatedText";

// Deterministic starfield coordinates (no Math.random() in render)
const stars = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  size: (i % 3) + 1,
  rx: ((i * 53 + 11) % 94 + 3) / 100,
  ry: ((i * 37 + 7) % 92 + 4) / 100,
  top: `${((i * 37 + 7) % 92) + 4}%`,
  left: `${((i * 53 + 11) % 94) + 3}%`,
  duration: `${3.2 + (i % 5) * 0.9}s`,
  delay: `${(i % 7) * 0.65}s`,
}));

const shootingStars = [
  { top: "18%", left: "78%", delay: "0.5s", duration: "7.5s" },
  { top: "36%", left: "88%", delay: "3.8s", duration: "9s" },
  { top: "24%", left: "62%", delay: "6.2s", duration: "8.2s" },
];

export function QuoteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const quoteScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.02, 0.96]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let isVisible = false;

    const syncSize = () => {
      canvas.width = section.clientWidth;
      canvas.height = section.clientHeight;
      if (prefersReduced) drawConstellations();
    };

    const drawConstellations = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const pts = stars.map((s) => ({ x: s.rx * w, y: s.ry * h }));
      const maxStarDist = Math.min(w * 0.16, 175);

      // Subtle permanent star-to-star constellation links
      ctx.lineWidth = 0.7;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxStarDist) {
            const alpha = (1 - dist / maxStarDist) * 0.14;
            ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      // Cursor-reactive golden constellation filaments
      if (pointerRef.current.active && !prefersReduced) {
        const px = pointerRef.current.x;
        const py = pointerRef.current.y;
        const cursorRadius = 210;

        for (let i = 0; i < pts.length; i++) {
          const dist = Math.hypot(pts[i].x - px, pts[i].y - py);
          if (dist < cursorRadius) {
            const alpha = (1 - dist / cursorRadius) * 0.42;
            ctx.strokeStyle = `rgba(232, 180, 184, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(pts[i].x, pts[i].y);
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      drawConstellations();
      rafId = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          drawConstellations();
          if (!prefersReduced && !rafId) {
            rafId = requestAnimationFrame(loop);
          }
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );

    syncSize();
    observer.observe(section);
    window.addEventListener("resize", syncSize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncSize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      ref={sectionRef}
      id="quote"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative py-16 md:py-20 flex items-center justify-center overflow-hidden bg-primary"
    >
      {/* Aurora Effect Background */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none animate-aurora"
        style={{
          background:
            "linear-gradient(135deg, #050505 0%, #0f172a 38%, #1e1b4b 58%, #2a1220 75%, #050505 100%)",
        }}
        aria-hidden="true"
      />

      {/* Interactive Constellation Lines Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Deterministic Star Field */}
      <div
        className="absolute inset-0 pointer-events-none opacity-65"
        aria-hidden="true"
      >
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              top: star.top,
              left: star.left,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Shooting Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {shootingStars.map((s, idx) => (
          <div
            key={idx}
            className="absolute w-32 h-[1.5px] rounded-full animate-shooting-star"
            style={{
              top: s.top,
              left: s.left,
              animationDelay: s.delay,
              animationDuration: s.duration,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.9), rgba(212,175,55,0.5), transparent)",
            }}
          />
        ))}
      </div>

      <FloatingParticles
        count={30}
        speed={0.1}
        maxSize={2}
        colors={["#d4af37", "#ffffff"]}
      />

      <motion.div
        style={{ scale: quoteScale }}
        className="relative z-10 w-full container-responsive text-center flex flex-col items-center justify-center"
      >
        <div className="space-y-4 w-full max-w-3xl mx-auto px-4">
          <span className="font-display text-5xl md:text-7xl text-gold/20 block select-none h-8 leading-none">
            &ldquo;
          </span>

          <blockquote className="font-display text-fluid-h2 font-medium text-white leading-relaxed md:leading-normal">
            <AnimatedText
              text="In all the world, there is no heart for me like yours."
              staggerDelay={0.06}
              blur
            />
          </blockquote>

          <span className="font-display text-5xl md:text-7xl text-gold/20 block select-none h-8 leading-none text-right">
            &rdquo;
          </span>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45, duration: 0.9 }}
            className="pt-4"
          >
            <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-3" />
            <cite className="font-handwritten text-xl md:text-2xl text-rose-gold not-italic">
              For Purnima
            </cite>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
