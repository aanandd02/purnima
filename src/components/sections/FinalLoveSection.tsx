"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { Heart, Sparkles, ArrowUp } from "lucide-react";
import { scrollToTarget } from "@/hooks/useSmoothScroll";

const textLines = [
  "Every moment with you feels like a blessing.",
  "Every memory with you feels precious.",
  "Every dream feels brighter because of you.",
  "And every tomorrow feels worth waiting for.",
  "Thank you for being you.",
];

// Deterministic falling petals (no Math.random() in render)
const petals = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${((i * 7.3 + 4) % 94) + 2}%`,
  top: `${-((i % 5) * 4)}%`,
  duration: `${10 + (i % 6) * 1.8}s`,
  delay: `${(i % 7) * 0.75}s`,
  rotation: (i * 43) % 360,
}));

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  isHeart: boolean;
}

export function FinalLoveSection() {
  const [revealed, setRevealed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<BurstParticle[]>([]);
  const rafRef = useRef<number>(0);

  const runBurstLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      burstRef.current = burstRef.current.filter((p) => p.alpha > 0.02);

      for (const p of burstRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.alpha *= 0.965;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        if (p.isHeart) {
          const s = p.size * 1.45;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y + s * 0.35);
          ctx.bezierCurveTo(p.x - s, p.y - s * 0.4, p.x - s * 0.5, p.y - s * 1.15, p.x, p.y - s * 0.45);
          ctx.bezierCurveTo(p.x + s * 0.5, p.y - s * 1.15, p.x + s, p.y - s * 0.4, p.x, p.y + s * 0.35);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (burstRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = 0;
      }
    };

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(step);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const syncSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    syncSize();
    window.addEventListener("resize", syncSize);
    return () => {
      window.removeEventListener("resize", syncSize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerLoveBurst = () => {
    setRevealed(true);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const cx = canvas.width / 2;
    const cy = canvas.height * 0.48;
    const palette = ["#d4af37", "#f8e8a6", "#e8b4b8", "#f8d7da", "#ffffff"];

    for (let i = 0; i < 48; i++) {
      const angle = (Math.PI * 2 * i) / 48 + (i % 3) * 0.08;
      const speed = 3 + (i % 5) * 1.45;
      burstRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: 2 + (i % 3) * 1.2,
        alpha: 1,
        color: palette[i % palette.length],
        isHeart: i % 3 === 0,
      });
    }

    runBurstLoop();
  };

  return (
    <section
      id="forever"
      className="relative w-full pt-12 pb-24 md:pt-16 xl:pb-16 flex flex-col items-center justify-center overflow-hidden bg-primary"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-secondary/15 to-primary pointer-events-none" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] max-w-[780px] aspect-square bg-gold/10 rounded-full blur-[110px] pointer-events-none" />

      <FloatingParticles
        count={34}
        speed={0.14}
        maxSize={2.8}
        colors={["#e8b4b8", "#d4af37"]}
      />

      {/* Deterministic Falling Petals */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {petals.map((p) => (
          <div
            key={p.id}
            className="absolute text-rose-gold/20 text-2xl animate-fall"
            style={{
              left: p.left,
              top: p.top,
              animationDuration: p.duration,
              animationDelay: p.delay,
              transform: `rotate(${p.rotation}deg)`,
            }}
          >
            🌸
          </div>
        ))}
      </div>

      {/* Burst Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full container-responsive flex flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="glass-strong rounded-3xl p-5 sm:p-7 md:p-9 border border-gold/25 w-full max-w-[640px] flex flex-col items-center text-center shadow-[0_0_50px_rgba(212,175,55,0.16)] relative overflow-hidden"
        >
          {/* Delicate Celestial Ring */}
          <svg
            viewBox="0 0 400 400"
            className="absolute -top-36 w-72 h-72 opacity-20 pointer-events-none animate-spin-slow"
            aria-hidden="true"
          >
            <circle
              cx="200"
              cy="200"
              r="180"
              fill="none"
              stroke="#d4af37"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </svg>

          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="mb-4 relative z-10"
          >
            <Heart className="w-9 h-9 text-rose-gold fill-rose-gold/45 glow-rose" />
          </motion.div>

          <h2 className="font-display text-fluid-h2 font-bold gradient-gold-shimmer tracking-wide mb-4 relative z-10">
            Forever Starts With You
          </h2>

          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold/45 to-transparent mx-auto mb-5" />

          <div className="space-y-3.5 mb-6 w-full relative z-10">
            {textLines.map((line, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.12 }}
                className="font-body text-fluid-p text-soft-pink/90 leading-relaxed font-light tracking-wide w-full"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-gold/45 to-transparent mx-auto mb-5" />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="font-handwritten text-3xl sm:text-4xl md:text-5xl text-rose-gold drop-shadow-sm mb-5"
          >
            Purnima
          </motion.p>

          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden w-full relative z-10"
              >
                <div className="mb-5 px-4 py-3.5 rounded-2xl border border-gold/25 bg-gold/5">
                  <p className="font-handwritten text-lg sm:text-xl text-soft-pink/95 leading-relaxed">
                    &ldquo;Whenever you look at this page, remember there is someone quietly wishing for your smile every single day.&rdquo;
                  </p>
                  <p className="mt-1.5 font-handwritten text-base sm:text-lg text-gold">
                    — Forever yours, Anand ❤️
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={triggerLoveBurst}
            className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-full border border-gold/45 bg-gold/10 hover:bg-gold/20 text-gold text-xs uppercase tracking-[0.22em] font-body transition-colors cursor-pointer shadow-[0_0_24px_rgba(212,175,55,0.2)] relative z-10"
          >
            <Sparkles className="w-4 h-4" />
            {revealed ? "Shower Stardust Again" : "One Last Surprise"}
          </motion.button>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 md:mt-12 flex flex-col items-center text-center w-full"
        >
          <h3 className="font-display text-lg sm:text-xl font-medium gradient-gold mb-2">
            Made With Love For Purnima 💛
          </h3>
          <p className="text-muted/75 text-xs sm:text-sm font-body italic mb-2">
            &ldquo;Some stories deserve their own universe.&rdquo;
          </p>
          <p className="text-muted/55 text-xs font-body mb-5">
            Crafted by Anand with infinite love • {new Date().getFullYear()}
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget("#hero")}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-full glass border border-white/15 hover:border-gold/40 text-[10px] uppercase tracking-[0.22em] text-muted hover:text-gold font-body transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back To Beginning
          </button>
        </motion.footer>
      </div>
    </section>
  );
}
