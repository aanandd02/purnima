"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
} from "lucide-react";
import Image from "next/image";
import { ImageData } from "@/lib/images";
import { closeTopLayer, attachClosedByFallback } from "@/lib/dialog";
import { setSmoothScrollPaused } from "@/hooks/useSmoothScroll";
import { cn } from "@/lib/utils";

interface LightboxProps {
  images: ImageData[];
  initialIndex: number;
  isOpen: boolean;
  autoStartSlideshow?: boolean;
  onClose: () => void;
}

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 48 : dir < 0 ? -48 : 0,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -48 : dir < 0 ? 48 : 0,
    scale: 0.96,
  }),
};

export function Lightbox({
  images,
  initialIndex,
  isOpen,
  autoStartSlideshow = false,
  onClose,
}: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(autoStartSlideshow);
  const [prevInitialIndex, setPrevInitialIndex] = useState(initialIndex);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [prevAutoStart, setPrevAutoStart] = useState(autoStartSlideshow);

  const touchStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (
    initialIndex !== prevInitialIndex ||
    isOpen !== prevIsOpen ||
    autoStartSlideshow !== prevAutoStart
  ) {
    setPrevInitialIndex(initialIndex);
    setPrevIsOpen(isOpen);
    setPrevAutoStart(autoStartSlideshow);
    setCurrentIndex(initialIndex);
    setDirection(0);
    setIsZoomed(false);
    setIsPlaying(isOpen ? autoStartSlideshow : false);
  }

  const handleClose = useCallback(() => {
    setIsPlaying(false);
    closeTopLayer(dialogRef.current, () => {
      setIsZoomed(false);
      onClose();
    });
  }, [onClose]);

  const goNext = useCallback(() => {
    setDirection(1);
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setIsZoomed(false);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }

    setSmoothScrollPaused(isOpen);
    return () => setSmoothScrollPaused(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isPlaying || images.length <= 1) return;
    const timer = setInterval(goNext, 4000);
    return () => clearInterval(timer);
  }, [isOpen, isPlaying, goNext, images.length]);

  useEffect(() => {
    if (!isOpen) return;
    thumbRefs.current[currentIndex]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [currentIndex, isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setIsPlaying(false);
        goNext();
      }
      if (e.key === "ArrowLeft") {
        setIsPlaying(false);
        goPrev();
      }
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };

    const handleCancel = (e: Event) => {
      e.preventDefault();
      handleClose();
    };

    const cleanupFallback = attachClosedByFallback(dialog, handleClose);
    dialog.addEventListener("cancel", handleCancel);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cleanupFallback();
      dialog.removeEventListener("cancel", handleCancel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose, goNext, goPrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = touchStartRef.current.x - e.changedTouches[0].clientX;
    const dy = touchStartRef.current.y - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      setIsPlaying(false);
      if (dx > 0) goNext();
      else goPrev();
    }
  };

  if (!images.length) return null;

  const activeImage = images[currentIndex] ?? images[0];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lightbox-title"
      className="luxury-dialog flex flex-col items-center justify-between px-3 sm:px-6 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {isOpen && (
        <div className="relative w-full h-full flex flex-col items-center justify-between">
          <h1 id="lightbox-title" className="sr-only">
            Memory photo gallery viewer
          </h1>

          {/* Top Bar */}
          <div className="w-full max-w-6xl flex items-center justify-between z-20 pt-1">
            <span className="px-3.5 py-2 rounded-full glass text-xs font-body tracking-[0.2em] text-gold/95">
              {currentIndex + 1} / {images.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className={cn(
                  "px-3 py-2 min-h-[44px] rounded-full glass hover:bg-white/10 transition-colors cursor-pointer inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-body",
                  isPlaying ? "text-gold border-gold/45" : "text-white/85"
                )}
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 text-gold" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-gold" />
                    <span className="hidden sm:inline">Slideshow</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setIsZoomed((z) => !z);
                }}
                className="w-11 h-11 rounded-full glass hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center"
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
              >
                {isZoomed ? (
                  <ZoomOut className="w-5 h-5 text-gold" />
                ) : (
                  <ZoomIn className="w-5 h-5 text-white" />
                )}
              </button>

              <button
                type="button"
                onClick={handleClose}
                autoFocus
                className="w-11 h-11 rounded-full glass hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 w-full max-w-5xl flex items-center justify-center my-2 sm:my-3 overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                goPrev();
              }}
              className="absolute left-0.5 sm:left-3 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full glass-strong hover:border-gold/40 hover:bg-gold/10 transition-all cursor-pointer flex items-center justify-center"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center max-w-[calc(100vw-5.75rem)] sm:max-w-3xl"
              >
                <motion.div
                  animate={{ scale: isZoomed ? 1.4 : 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  onClick={() => {
                    setIsPlaying(false);
                    setIsZoomed((z) => !z);
                  }}
                  className={cn(
                    "relative rounded-xl overflow-hidden border border-gold/25 shadow-[0_24px_80px_rgba(0,0,0,0.8)]",
                    isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                  )}
                >
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    width={activeImage.width}
                    height={activeImage.height}
                    className="object-contain max-h-[58vh] sm:max-h-[64vh] w-auto mx-auto"
                    priority
                  />
                </motion.div>

                <p className="mt-3 sm:mt-4 text-center text-soft-pink/95 font-handwritten text-xl sm:text-2xl tracking-wide px-2">
                  {activeImage.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                goNext();
              }}
              className="absolute right-0.5 sm:right-3 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full glass-strong hover:border-gold/40 hover:bg-gold/10 transition-all cursor-pointer flex items-center justify-center"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>
          </div>

          {/* Interactive Thumbnail Filmstrip */}
          <div className="w-full max-w-4xl overflow-x-auto pb-1 z-20 no-scrollbar">
            <div className="flex items-center justify-start sm:justify-center gap-2 px-2 py-1">
              {images.map((img, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={img.src}
                    ref={(el) => {
                      thumbRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setDirection(idx > currentIndex ? 1 : -1);
                      setIsZoomed(false);
                      setCurrentIndex(idx);
                    }}
                    aria-label={`View photo ${idx + 1}: ${img.caption}`}
                    className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-300 cursor-pointer border ${
                      active
                        ? "border-gold scale-110 shadow-[0_0_14px_rgba(212,175,55,0.55)]"
                        : "border-white/10 opacity-45 hover:opacity-85"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      className="object-cover object-[50%_20%]"
                      sizes="48px"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
