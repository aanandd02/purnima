"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseOpacity: number;
  phase: number;
  color: string;
}

interface FloatingParticlesProps {
  count?: number;
  colors?: string[];
  maxSize?: number;
  speed?: number;
  className?: string;
}

export function FloatingParticles({
  count = 50,
  colors = ["#d4af37", "#e8b4b8", "#f8d7da"],
  maxSize = 3,
  speed = 0.3,
  className,
}: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);

  const initParticles = useCallback(
    (width: number, height: number) => {
      const particles: Particle[] = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * speed,
          vy: (Math.random() - 0.5) * speed - 0.04,
          size: Math.random() * maxSize + 0.6,
          baseOpacity: Math.random() * 0.5 + 0.15,
          phase: Math.random() * Math.PI * 2,
          color: colors[i % colors.length],
        });
      }
      return particles;
    },
    [count, colors, maxSize, speed]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;

    const drawFrame = (time: number, animatePositions: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particlesRef.current) {
        if (animatePositions) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const twinkle =
          0.65 + 0.35 * Math.sin(time * 0.0018 + p.phase);
        ctx.globalAlpha = p.baseOpacity * twinkle;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.size > maxSize * 0.68) {
          ctx.globalAlpha = p.baseOpacity * twinkle * 0.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particlesRef.current = initParticles(width, height);
      if (prefersReduced) {
        drawFrame(0, false);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (prefersReduced) {
      return () => window.removeEventListener("resize", resize);
    }

    let isVisible = true;

    const animate = (time: number) => {
      if (!isVisible) return;
      drawFrame(time, true);
      animRef.current = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        cancelAnimationFrame(animRef.current);
        if (isVisible) {
          animRef.current = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(canvas);
    animRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      observer.disconnect();
      cancelAnimationFrame(animRef.current);
    };
  }, [initParticles, maxSize]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className || ""}`}
      aria-hidden="true"
    />
  );
}
