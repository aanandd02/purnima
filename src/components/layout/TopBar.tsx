"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Music, VolumeX } from "lucide-react";
import { romanticAudio } from "@/lib/romanticAudio";
import { scrollToTarget } from "@/hooks/useSmoothScroll";
import { cn } from "@/lib/utils";

export function TopBar() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return romanticAudio.subscribe(setIsPlaying);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-[75] pointer-events-none px-3.5 sm:px-6 pt-[max(0.75rem,env(safe-area-inset-top))]"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
        {/* Monogram Crest */}
        <button
          type="button"
          onClick={() => scrollToTarget("#hero")}
          aria-label="Back to top"
          className="pointer-events-auto glass-strong rounded-full px-3.5 py-2 min-h-[40px] border border-gold/25 hover:border-gold/50 transition-colors flex items-center gap-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] cursor-pointer"
        >
          <span className="font-display text-xs sm:text-sm font-semibold gradient-gold tracking-[0.16em]">
            P
          </span>
          <Heart className="w-3 h-3 text-rose-gold fill-rose-gold/80 animate-pulse" />
          <span className="font-display text-xs sm:text-sm font-semibold gradient-gold tracking-[0.16em]">
            A
          </span>
        </button>

        {/* Romantic Melody Toggle */}
        <button
          type="button"
          onClick={() => void romanticAudio.toggle()}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Pause romantic melody" : "Play romantic melody"}
          className={cn(
            "pointer-events-auto glass-strong rounded-full px-3.5 py-2 min-h-[40px] border transition-all flex items-center gap-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] cursor-pointer",
            isPlaying
              ? "border-gold/55 text-gold shadow-[0_0_20px_rgba(212,175,55,0.22)]"
              : "border-white/15 text-white/80 hover:border-gold/40 hover:text-gold"
          )}
        >
          {isPlaying ? (
            <>
              <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                <motion.span
                  animate={{ height: ["35%", "100%", "45%"] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[2px] rounded-full bg-gold"
                />
                <motion.span
                  animate={{ height: ["90%", "30%", "85%"] }}
                  transition={{ duration: 0.75, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[2px] rounded-full bg-rose-gold"
                />
                <motion.span
                  animate={{ height: ["45%", "95%", "35%"] }}
                  transition={{ duration: 1.05, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[2px] rounded-full bg-gold"
                />
              </span>
              <span className="text-[10px] sm:text-[11px] font-body uppercase tracking-[0.18em]">
                Melody On
              </span>
            </>
          ) : (
            <>
              <Music className="w-3.5 h-3.5 text-gold/85" />
              <span className="text-[10px] sm:text-[11px] font-body uppercase tracking-[0.18em]">
                Play Melody
              </span>
              <VolumeX className="w-3 h-3 text-muted/60 hidden sm:inline" />
            </>
          )}
        </button>
      </div>
    </motion.header>
  );
}
