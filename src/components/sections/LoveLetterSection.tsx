"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const letterLines = [
  "Some people enter our lives quietly and change everything forever.",
  "",
  "You are one of those rare souls.",
  "",
  "Your voice on our secret calls brings peace.",
  "Your messages bring comfort.",
  "Even though we haven't met in person yet, you make my life beautiful.",
  "",
  "Every moment spent thinking about you feels special.",
  "And every future I imagine has you in it.",
];

const petalPositions = [
  { left: "12%", duration: "11s", delay: "0.5s" },
  { left: "28%", duration: "14s", delay: "3.2s" },
  { left: "46%", duration: "12s", delay: "1.6s" },
  { left: "64%", duration: "15s", delay: "4.1s" },
  { left: "79%", duration: "10s", delay: "0.2s" },
  { left: "91%", duration: "13s", delay: "2.4s" },
];

export function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="love-letter"
      className="section-padding relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary/25 to-primary" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full container-responsive">
        <SectionHeading
          eyebrow="Chapter II · Love Letter"
          title="A Letter From My Heart"
          subtitle="Sealed in gold, written with every quiet thought of you."
        />

        <div className="max-w-xl mx-auto">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* Sealed Wax Envelope */
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03, y: -10 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  data-cursor="Open"
                  className="w-full text-left group relative paper-texture rounded-2xl p-5 sm:p-7 border border-gold/25 shadow-[0_24px_80px_rgba(0,0,0,0.65)] hover:border-gold/50 transition-all duration-500 overflow-hidden cursor-pointer"
                >
                  {/* Diagonal envelope fold lines */}
                  <svg
                    viewBox="0 0 800 420"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 0 L400 225 L800 0"
                      fill="rgba(212,175,55,0.04)"
                      stroke="rgba(212,175,55,0.28)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M0 420 L315 180 M800 420 L485 180"
                      stroke="rgba(212,175,55,0.16)"
                      strokeWidth="1"
                    />
                  </svg>

                  <div className="relative z-10 flex flex-col items-center justify-center py-4 sm:py-6 text-center">
                    <span className="text-[11px] uppercase tracking-[0.28em] text-gold/75 font-body mb-5">
                      For Purnima Only
                    </span>

                    {/* Wax Seal Medallion */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: -6 }}
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 280, damping: 16 }}
                      className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shadow-[0_12px_36px_rgba(212,175,55,0.45)]"
                      style={{
                        background:
                          "radial-gradient(circle at 35% 30%, #f5e6a3 0%, #d4af37 45%, #8c6b17 100%)",
                      }}
                    >
                      <div className="absolute inset-1.5 rounded-full border border-primary/30" />
                      <div className="flex flex-col items-center">
                        <Heart className="w-6 h-6 text-primary fill-primary/80 mb-0.5" />
                        <span className="font-display text-[11px] font-bold tracking-[0.2em] text-primary">
                          P &amp; A
                        </span>
                      </div>

                      <div className="absolute -inset-3 rounded-full border border-gold/35 animate-pulse-glow pointer-events-none" />
                    </motion.div>

                    <p className="mt-4 font-handwritten text-lg sm:text-xl text-rose-gold group-hover:text-soft-pink transition-colors">
                      Tap to break the wax seal &amp; read
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-muted/75 font-body tracking-widest uppercase">
                      <Sparkles className="w-3.5 h-3.5 text-gold" />
                      Unfold Letter
                    </span>
                  </div>
                </button>
              </motion.div>
            ) : (
              /* Unfolded Parchment Letter */
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="paper-texture rounded-2xl p-5 sm:p-7 md:p-9 relative overflow-hidden shadow-[0_28px_90px_rgba(0,0,0,0.7)]">
                  {/* Gold border */}
                  <div className="absolute inset-0 rounded-2xl border border-gold/25 pointer-events-none" />
                  <div className="absolute inset-[5px] rounded-2xl border border-gold/10 pointer-events-none" />

                  {/* Corner ornaments */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-gold/35 rounded-tl-lg pointer-events-none" />
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/35 rounded-tr-lg pointer-events-none" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-gold/35 rounded-bl-lg pointer-events-none" />
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-gold/35 rounded-br-lg pointer-events-none" />

                  {/* Deterministic floating petals */}
                  {petalPositions.map((style, i) => (
                    <div
                      key={i}
                      className="absolute text-rose-gold/15 text-2xl animate-fall pointer-events-none"
                      style={{
                        left: style.left,
                        top: "-5%",
                        animationDuration: style.duration,
                        animationDelay: style.delay,
                      }}
                      aria-hidden="true"
                    >
                      🌸
                    </div>
                  ))}

                  {/* Letter Content */}
                  <div className="relative z-10 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-gold/15">
                      <span className="text-[10px] font-body uppercase tracking-[0.24em] text-gold/75">
                        Written In Quiet Hours
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full border border-gold/25 bg-gold/10 text-[10px] font-body uppercase tracking-[0.2em] text-gold">
                        P ♥ A
                      </span>
                    </div>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="font-handwritten text-gold text-2xl sm:text-2xl mb-4"
                    >
                      My Dearest Purnima,
                    </motion.p>

                    {letterLines.map((line, index) =>
                      line === "" ? (
                        <div key={index} className="h-3.5 sm:h-4" />
                      ) : (
                        <motion.p
                          key={index}
                          initial={{ opacity: 0, x: -12, filter: "blur(4px)" }}
                          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                          transition={{
                            duration: 0.65,
                            delay: 0.15 + index * 0.11,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="font-handwritten text-[1.22rem] sm:text-xl text-soft-pink/95 leading-[1.8]"
                        >
                          {line}
                        </motion.p>
                      )
                    )}

                    <div className="h-5" />

                    {/* Animated SVG Flourish + Signature */}
                    <div className="flex flex-col items-end">
                      <svg
                        viewBox="0 0 180 34"
                        className="w-36 h-8 mb-1 overflow-visible"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M6 22 C 42 4, 72 30, 108 14 C 132 4, 152 24, 174 12"
                          fill="none"
                          stroke="#d4af37"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 0.7 }}
                          transition={{
                            duration: 1.2,
                            delay: 1.2,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />
                      </svg>
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.35 }}
                        className="font-handwritten text-xl sm:text-2xl text-gold text-right leading-snug"
                      >
                        Forever yours,
                        <br />
                        <span className="text-rose-gold">Anand ❤️</span>
                      </motion.p>
                    </div>

                    <div className="pt-5 flex justify-start">
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-2 min-h-[44px] px-3 -ml-3 rounded-full text-xs font-body uppercase tracking-[0.2em] text-muted/80 hover:text-gold transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Fold Letter Again
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
