"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MailOpen, Heart, Sun, Moon, Star, X } from "lucide-react";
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
  const baseId = useId();
  const panelId = `${baseId}-reading-panel`;

  const activeEnv = selectedIndex !== null ? envelopes[selectedIndex] : null;
  const ActiveIcon = activeEnv?.icon ?? Mail;

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Symmetrical Row of 4 Sealed Envelopes (all closed by default) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {envelopes.map((env, index) => {
          const isOpen = selectedIndex === index;
          const Icon = env.icon;

          return (
            <button
              key={env.theme}
              type="button"
              aria-expanded={isOpen}
              aria-controls={isOpen ? panelId : undefined}
              onClick={() => setSelectedIndex(isOpen ? null : index)}
              className={cn(
                "relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2",
                "after:content-[''] after:absolute after:inset-x-3 after:bottom-0 after:border-b-2 after:transition-opacity after:duration-300",
                isOpen
                  ? "glass-strong border-gold/50 text-white shadow-[0_8px_24px_rgba(212,175,55,0.16)] after:border-gold after:opacity-100"
                  : "glass border-white/10 text-muted hover:text-white hover:border-gold/30 after:border-transparent after:opacity-0"
              )}
            >
              <span
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center bg-gradient-to-br border border-white/10 shrink-0",
                  env.accent
                )}
              >
                <Icon className="w-3.5 h-3.5 text-white/90" />
              </span>

              <span className="flex-1 min-w-0">
                <span className="text-[9px] uppercase tracking-[0.2em] text-gold/75 font-body block">
                  Open When
                </span>
                <span className="text-xs font-display font-semibold block whitespace-nowrap">
                  {env.theme}
                </span>
              </span>

              {isOpen ? (
                <MailOpen className="w-3.5 h-3.5 text-gold shrink-0" />
              ) : (
                <Mail className="w-3.5 h-3.5 text-muted/45 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Dedicated Reading Card (only unfolds when an envelope is opened) */}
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
            <div className="paper-texture rounded-2xl p-5 sm:p-6 border border-gold/25 shadow-[0_18px_50px_rgba(0,0,0,0.55)] relative overflow-hidden">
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
                <div
                  className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br border border-gold/25 shrink-0",
                    activeEnv.accent
                  )}
                >
                  <ActiveIcon className="w-4 h-4 text-gold" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-gold/80 font-body">
                      Open When · {activeEnv.theme}
                    </span>

                    <div className="flex items-center gap-2.5">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-rose-gold/75 font-body hidden sm:inline">
                        {activeEnv.tag}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(null)}
                        aria-label="Close note"
                        className="w-6 h-6 rounded-full border border-white/10 bg-white/5 hover:border-gold/40 hover:text-gold text-muted/70 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <p className="font-handwritten text-lg sm:text-xl text-soft-pink/95 leading-relaxed">
                    &ldquo;{activeEnv.message}&rdquo;
                  </p>

                  <p className="mt-3 text-right font-handwritten text-lg sm:text-xl text-gold">
                    — Always yours, Anand ❤️
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
