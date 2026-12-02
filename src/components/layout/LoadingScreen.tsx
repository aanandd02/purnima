"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music } from "lucide-react";
import { romanticAudio } from "@/lib/romanticAudio";

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = setTimeout(
      () => setIsLoading(false),
      prefersReduced ? 250 : 2100
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
          }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-primary px-6 select-none"
        >
          {/* Ambient radial aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(212,175,55,0.16) 0%, rgba(232,180,184,0.06) 42%, transparent 72%)",
            }}
          />

          {/* Orbital Luxury Monogram Crest */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center mb-6">
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full animate-spin-slow"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r="55"
                fill="none"
                stroke="rgba(212,175,55,0.28)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            </svg>
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <motion.circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="url(#loaderGold)"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, rotate: -90 }}
                animate={{ pathLength: 1, rotate: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              />
              <defs>
                <linearGradient id="loaderGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4af37" />
                  <stop offset="50%" stopColor="#f8e8a6" />
                  <stop offset="100%" stopColor="#e8b4b8" />
                </linearGradient>
              </defs>
            </svg>

            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display text-2xl sm:text-3xl italic gradient-gold font-semibold"
            >
              P
            </motion.span>
          </div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 18, letterSpacing: "0.28em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.06em" }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-5xl font-bold gradient-gold-shimmer relative z-10 text-center"
          >
            Purnima
          </motion.h1>

          {/* Progress shimmer bar */}
          <div className="mt-5 w-36 h-[2px] bg-white/10 rounded-full overflow-hidden relative z-10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left bg-gradient-to-r from-gold via-soft-pink to-gold"
            />
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-5 text-muted text-xs sm:text-sm tracking-[0.32em] uppercase font-body text-center"
          >
            Every Story Begins With Love
          </motion.p>

          {/* Skip / Enter actions */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 relative z-10"
          >
            <button
              type="button"
              onClick={() => {
                void romanticAudio.start();
                setIsLoading(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-gold/45 bg-gold/10 text-[11px] uppercase tracking-[0.22em] text-gold hover:bg-gold/20 transition-colors cursor-pointer"
            >
              <Music className="w-3.5 h-3.5" />
              Enter With Melody
            </button>
            <button
              type="button"
              onClick={() => setIsLoading(false)}
              className="px-4 py-2.5 min-h-[44px] text-[11px] uppercase tracking-[0.22em] text-muted/85 hover:text-gold transition-colors cursor-pointer"
            >
              Enter Story →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
