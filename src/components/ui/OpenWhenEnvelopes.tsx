"use client";

import { useState, useId, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MailOpen, Heart, Sun, Moon, Star, X, Sparkles, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const envelopes = [
  {
    theme: "You Feel Low",
    tag: "Comfort",
    icon: Moon,
    accent: "from-blue-400/20 to-indigo-500/20",
    message:
      "Even the moon goes through quiet nights, yet it always returns luminous and whole. Your name is Purnima for a reason — never doubt the light you carry in my life.",
  },
  {
    theme: "You Miss Me",
    tag: "Closeness",
    icon: Heart,
    accent: "from-rose-gold/25 to-pink-500/20",
    message:
      "Even before our very first meeting in person, you are already the closest person to my heart. Close your eyes for a moment — I am right there beside you in every thought.",
  },
  {
    theme: "It's Late at Night",
    tag: "Quiet Calls",
    icon: Star,
    accent: "from-amber-400/20 to-gold/20",
    message:
      "Every quiet secret phone call we've shared stays etched in my memory. Hearing your soft voice at the end of a long day turns any ordinary night into peace.",
  },
  {
    theme: "You Need a Smile",
    tag: "First Sight",
    icon: Sun,
    accent: "from-yellow-400/20 to-amber-300/20",
    message:
      "The moment I first saw your photograph, something inside me quietly said 'it's her.' That gentle smile of yours is still my favourite sight in the entire world.",
  },
];

export function OpenWhenEnvelopes() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [openedIndices, setOpenedIndices] = useState<number[]>([]);
  const baseId = useId();
  const panelId = `${baseId}-reading-panel`;
  const panelRef = useRef<HTMLDivElement>(null);

  const activeEnv = selectedIndex !== null ? envelopes[selectedIndex] : null;
  const ActiveIcon = activeEnv?.icon ?? Mail;
  const allDiscovered = openedIndices.length === envelopes.length;

  const handleSelect = (index: number) => {
    const isAlreadySelected = selectedIndex === index;
    setSelectedIndex(isAlreadySelected ? null : index);

    if (!isAlreadySelected) {
      setOpenedIndices((prev) => (prev.includes(index) ? prev : [...prev, index]));
      requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Discovery Counter Pill */}
      <div className="flex justify-center mb-4">
        <div
          className={cn(
            "inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.22em] font-body border transition-all duration-500",
            allDiscovered
              ? "bg-gold/20 border-gold/50 text-gold shadow-[0_0_22px_rgba(212,175,55,0.25)]"
              : "glass border-gold/20 text-muted"
          )}
        >
          <Sparkles className="w-3 h-3 text-gold" />
          {allDiscovered
            ? "All 4 Secret Notes Unsealed ✨"
            : `${openedIndices.length} / ${envelopes.length} Notes Unsealed`}
        </div>
      </div>

      {/* Symmetrical Row of 4 Sealed Envelopes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {envelopes.map((env, index) => {
          const isOpen = selectedIndex === index;
          const wasOpened = openedIndices.includes(index);
          const Icon = env.icon;

          return (
            <button
              key={env.theme}
              type="button"
              aria-expanded={isOpen}
              aria-controls={isOpen ? panelId : undefined}
              onClick={() => handleSelect(index)}
              className={cn(
                "relative min-h-[60px] flex items-center gap-3 px-3.5 py-3 rounded-xl border text-left cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2",
                "after:content-[''] after:absolute after:inset-x-3 after:bottom-0 after:border-b-2 after:transition-opacity after:duration-300",
                isOpen
                  ? "glass-strong border-gold/55 text-white shadow-[0_8px_24px_rgba(212,175,55,0.2)] after:border-gold after:opacity-100"
                  : wasOpened
                    ? "glass border-gold/25 text-white/90 hover:border-gold/45 after:border-transparent after:opacity-0"
                    : "glass border-white/10 text-muted hover:text-white hover:border-gold/30 after:border-transparent after:opacity-0"
              )}
            >
              <span
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br border border-white/15 shrink-0",
                  env.accent
                )}
              >
                <Icon className="w-4 h-4 text-white/95" />
              </span>

              <span className="flex-1 min-w-0">
                <span className="text-[9px] uppercase tracking-[0.2em] text-gold/80 font-body block">
                  Open When
                </span>
                <span className="text-[13px] sm:text-xs font-display font-semibold block leading-snug">
                  {env.theme}
                </span>
              </span>

              {isOpen ? (
                <MailOpen className="w-4 h-4 text-gold shrink-0" />
              ) : wasOpened ? (
                <Check className="w-3.5 h-3.5 text-gold/75 shrink-0" />
              ) : (
                <Mail className="w-4 h-4 text-muted/55 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Dedicated Reading Card */}
      <div ref={panelRef}>
        <AnimatePresence mode="wait">
          {activeEnv && (
            <motion.div
              id={panelId}
              key={activeEnv.theme}
              initial={{ opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.985 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-2xl mx-auto"
            >
              <div className="paper-texture rounded-2xl p-5 sm:p-6 border border-gold/30 shadow-[0_18px_50px_rgba(0,0,0,0.6)] relative overflow-hidden">
                {/* Subtle corner glow */}
                <div
                  className={cn(
                    "absolute -top-16 -right-16 w-48 h-48 rounded-full blur-[50px] opacity-25 bg-gradient-to-br pointer-events-none",
                    activeEnv.accent
                  )}
                  aria-hidden="true"
                />

                {/* Delicate inner border */}
                <div className="absolute inset-[5px] rounded-xl border border-gold/10 pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-3.5">
                  <div className="flex items-center justify-between sm:block">
                    <div
                      className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br border border-gold/25 shrink-0",
                        activeEnv.accent
                      )}
                    >
                      <ActiveIcon className="w-4 h-4 text-gold" />
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedIndex(null)}
                      aria-label="Close note"
                      className="sm:hidden w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:border-gold/40 hover:text-gold text-muted flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-gold/85 font-body">
                        Open When · {activeEnv.theme}
                      </span>

                      <div className="hidden sm:flex items-center gap-2.5">
                        <span className="text-[9px] uppercase tracking-[0.2em] text-rose-gold/80 font-body">
                          {activeEnv.tag}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedIndex(null)}
                          aria-label="Close note"
                          className="w-8 h-8 rounded-full border border-white/10 bg-white/5 hover:border-gold/40 hover:text-gold text-muted/80 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="font-handwritten text-[1.22rem] sm:text-xl text-soft-pink/95 leading-[1.8]">
                      &ldquo;{activeEnv.message}&rdquo;
                    </p>

                    <p className="mt-3.5 text-right font-handwritten text-lg sm:text-xl text-gold">
                      — Always yours, Anand ❤️
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Special Unlocked Promise when all 4 notes are discovered */}
      <AnimatePresence>
        {allDiscovered && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-xl mx-auto text-center px-4 py-3 rounded-2xl glass border border-gold/30"
          >
            <p className="font-handwritten text-lg sm:text-xl text-rose-gold">
              &ldquo;No matter the distance or the hour, you are always my favourite thought, Purnima.&rdquo; 💛
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
