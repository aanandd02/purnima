"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { ImageData } from "@/lib/images";
import { closeTopLayer, attachClosedByFallback } from "@/lib/dialog";

interface LightboxProps {
  images: ImageData[];
  initialIndex: number;
  isOpen: boolean;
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
  onClose,
}: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [prevInitialIndex, setPrevInitialIndex] = useState(initialIndex);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [touchStart, setTouchStart] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (initialIndex !== prevInitialIndex || isOpen !== prevIsOpen) {
    setPrevInitialIndex(initialIndex);
    setPrevIsOpen(isOpen);
    setCurrentIndex(initialIndex);
    setDirection(0);
    setIsZoomed(false);
  }

  const handleClose = useCallback(() => {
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
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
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
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  if (!images.length) return null;

  const activeImage = images[currentIndex] ?? images[0];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lightbox-title"
      className="luxury-dialog flex flex-col items-center justify-between p-4 sm:p-6"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {isOpen && (
        <div className="relative w-full h-full flex flex-col items-center justify-between">
          <h1 id="lightbox-title" className="sr-only">
            Memory photo gallery viewer
          </h1>

          {/* Top Bar */}
          <div className="w-full max-w-6xl flex items-center justify-between z-20 pt-1">
            <span className="px-3.5 py-1.5 rounded-full glass text-xs font-body tracking-[0.2em] text-gold/90">
              {currentIndex + 1} / {images.length}
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                className="p-2.5 rounded-full glass hover:bg-white/10 transition-colors cursor-pointer"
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
                className="p-2.5 rounded-full glass hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 w-full max-w-5xl flex items-center justify-center my-3 overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-1 sm:left-3 z-20 p-3 rounded-full glass-strong hover:border-gold/40 hover:bg-gold/10 transition-all cursor-pointer"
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
                className="flex flex-col items-center justify-center max-w-[84vw] sm:max-w-3xl"
              >
                <motion.div
                  animate={{ scale: isZoomed ? 1.45 : 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  onClick={() => setIsZoomed((z) => !z)}
                  className="relative rounded-xl overflow-hidden border border-gold/20 shadow-[0_24px_80px_rgba(0,0,0,0.8)] cursor-zoom-in"
                >
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    width={activeImage.width}
                    height={activeImage.height}
                    className="object-contain max-h-[64vh] w-auto mx-auto"
                    priority
                  />
                </motion.div>

                <p className="mt-4 text-center text-soft-pink/90 font-handwritten text-xl sm:text-2xl tracking-wide">
                  {activeImage.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={goNext}
              className="absolute right-1 sm:right-3 z-20 p-3 rounded-full glass-strong hover:border-gold/40 hover:bg-gold/10 transition-all cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </button>
          </div>

          {/* Interactive Thumbnail Filmstrip */}
          <div className="w-full max-w-4xl overflow-x-auto pb-1 z-20">
            <div className="flex items-center justify-start sm:justify-center gap-2 px-2 py-1">
              {images.map((img, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => {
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
                      className="object-cover"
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
