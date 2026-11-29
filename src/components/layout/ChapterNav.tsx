"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, X } from "lucide-react";
import { scrollToTarget } from "@/hooks/useSmoothScroll";
import { cn } from "@/lib/utils";

const chapters = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "Her Soul" },
  { id: "love-letter", label: "Letter" },
  { id: "open-when", label: "Secret Notes" },
  { id: "gallery", label: "Gallery" },
  { id: "timeline", label: "Journey" },
  { id: "quote", label: "Promise" },
  { id: "dreams", label: "Dreams" },
  { id: "reasons", label: "Reasons" },
  { id: "forever", label: "Forever" },
];

export function ChapterNav() {
  const [activeId, setActiveId] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const elements = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -35% 0px",
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const activeIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeId)
  );
  const activeChapter = chapters[activeIndex] ?? chapters[0];

  const handleJump = (id: string) => {
    setMobileMenuOpen(false);
    scrollToTarget(`#${id}`);
  };

  return (
    <>
      {/* Desktop Right-Edge Chapter Rail */}
      <motion.nav
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.3, duration: 0.7 }}
        aria-label="Story chapters"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-[75] hidden xl:flex flex-col items-end gap-2.5"
      >
        {chapters.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleJump(chapter.id)}
              className="group flex items-center gap-3 py-0.5 cursor-pointer focus-visible:outline-none"
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? "location" : undefined}
            >
              <span
                className={cn(
                  "text-[10px] font-body uppercase tracking-[0.2em] px-2.5 py-1 rounded-full transition-all duration-300",
                  isActive
                    ? "opacity-100 translate-x-0 text-gold glass border-gold/30"
                    : "opacity-0 translate-x-2 text-muted/80 group-hover:opacity-100 group-hover:translate-x-0"
                )}
              >
                {chapter.label}
              </span>

              <span
                className={cn(
                  "block rounded-full transition-all duration-300",
                  isActive
                    ? "w-2.5 h-2.5 bg-gold shadow-[0_0_10px_rgba(212,175,55,0.8)] scale-110"
                    : "w-1.5 h-1.5 bg-white/25 group-hover:bg-rose-gold/80 group-hover:scale-125"
                )}
              />
            </button>
          );
        })}
      </motion.nav>

      {/* Mobile & Tablet Floating Chapter Pill */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[75] xl:hidden flex flex-col items-center">
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              {/* Dismiss backdrop */}
              <div
                className="fixed inset-0 z-[-1]"
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mb-3 w-64 glass-strong rounded-2xl p-2 border border-gold/30 shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
                role="menu"
                aria-label="Jump to story chapter"
              >
                <div className="grid grid-cols-1 gap-0.5 max-h-[55vh] overflow-y-auto">
                  {chapters.map((chapter, idx) => {
                    const isActive = activeId === chapter.id;
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleJump(chapter.id)}
                        className={cn(
                          "w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-body transition-colors cursor-pointer",
                          isActive
                            ? "bg-gold/15 text-gold font-medium"
                            : "text-white/80 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <span className="tracking-wide">{chapter.label}</span>
                        <span className="text-[10px] tracking-[0.2em] text-gold/65">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.5 }}
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-label="Open chapter navigation"
          className="glass-strong rounded-full px-4 py-2 border border-gold/30 shadow-[0_8px_28px_rgba(0,0,0,0.6)] flex items-center gap-2.5 cursor-pointer hover:border-gold/55 transition-colors"
        >
          {mobileMenuOpen ? (
            <X className="w-3.5 h-3.5 text-gold" />
          ) : (
            <Compass className="w-3.5 h-3.5 text-gold" />
          )}
          <span className="text-[11px] font-body uppercase tracking-[0.2em] text-white/90 whitespace-nowrap">
            {String(activeIndex + 1).padStart(2, "0")} · {activeChapter.label}
          </span>
        </motion.button>
      </div>
    </>
  );
}
