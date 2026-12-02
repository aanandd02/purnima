"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { LayoutGrid, GalleryHorizontalEnd, Play } from "lucide-react";
import { allImages } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/ui/Lightbox";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { cn } from "@/lib/utils";

export function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [startSlideshow, setStartSlideshow] = useState(false);
  const [viewMode, setViewMode] = useState<"masonry" | "strip">("masonry");

  const openLightbox = (index: number, autoplay = false) => {
    setLightboxIndex(index);
    setStartSlideshow(autoplay);
    setLightboxOpen(true);
  };

  return (
    <section
      id="gallery"
      className="section-padding relative overflow-hidden bg-primary"
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary/10 to-primary pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-rose-gold/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <FloatingParticles
        count={45}
        speed={0.12}
        maxSize={2}
        colors={["#d4af37", "#ffffff"]}
      />

      <div className="relative z-10 w-full container-responsive">
        <SectionHeading
          eyebrow="Chapter IV · Gallery"
          title="The Purnima Gallery"
          subtitle="A cinematic collection of her grace, smiles, and radiance captured in time."
        />

        {/* View Mode Switcher & Slideshow Trigger */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-5">
          <div className="inline-flex items-center p-1 rounded-full glass border border-gold/20 gap-1">
            <button
              type="button"
              onClick={() => setViewMode("masonry")}
              className={cn(
                "inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 min-h-[38px] rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-body transition-all cursor-pointer",
                viewMode === "masonry"
                  ? "bg-gold/20 text-gold border border-gold/30"
                  : "text-muted hover:text-white"
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("strip")}
              className={cn(
                "inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 min-h-[38px] rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-body transition-all cursor-pointer",
                viewMode === "strip"
                  ? "bg-gold/20 text-gold border border-gold/30"
                  : "text-muted hover:text-white"
              )}
            >
              <GalleryHorizontalEnd className="w-3.5 h-3.5" />
              Cinema Strip
            </button>
          </div>

          <button
            type="button"
            onClick={() => openLightbox(0, true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full glass border border-rose-gold/30 text-rose-gold hover:bg-rose-gold/15 hover:border-rose-gold/50 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-body transition-all cursor-pointer"
          >
            <Play className="w-3 h-3 fill-rose-gold/80" />
            Play Slideshow
          </button>
        </div>

        {viewMode === "masonry" ? (
          /* Masonry Layout */
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4 w-full">
            {allImages.map((image, index) => (
              <motion.div
                key={image.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.65,
                  delay: (index % 4) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="break-inside-avoid relative scroll-reveal-card"
              >
                <button
                  type="button"
                  data-cursor="View"
                  onClick={() => openLightbox(index, false)}
                  className="w-full text-left block group cursor-pointer relative rounded-2xl overflow-hidden glass border border-white/10 hover:border-gold/35 transition-all duration-500 hover:shadow-[0_12px_36px_rgba(212,175,55,0.2)]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="absolute inset-0 flex flex-col justify-end p-2.5 sm:p-3.5 pointer-events-none">
                    <h3 className="font-display text-[11px] sm:text-sm text-white font-semibold leading-snug mb-0.5 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500 delay-75">
                      {image.caption}
                    </h3>
                    <p className="text-gold/90 font-body text-[8px] sm:text-[9px] uppercase tracking-[0.2em] md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500 delay-150">
                      Frame {String(index + 1).padStart(2, "0")} · Tap to View
                    </p>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Horizontal Cinema Filmstrip */
          <div className="flex gap-3.5 sm:gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar -mx-2 px-2">
            {allImages.map((image, index) => (
              <motion.button
                key={image.src}
                type="button"
                data-cursor="View"
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                onClick={() => openLightbox(index, false)}
                className="snap-center flex-shrink-0 w-[72vw] sm:w-[230px] md:w-[250px] text-left group relative rounded-2xl overflow-hidden glass border border-gold/25 cursor-pointer"
              >
                <div className="relative w-full aspect-[3/4] overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    sizes="(max-width: 640px) 72vw, 250px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-3.5">
                    <span className="text-[9px] uppercase tracking-[0.22em] text-gold/85 font-body">
                      Frame {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="font-display text-sm sm:text-base text-white font-semibold mt-0.5 leading-snug">
                      {image.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      <Lightbox
        images={allImages}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        autoStartSlideshow={startSlideshow}
        onClose={() => {
          setLightboxOpen(false);
          setStartSlideshow(false);
        }}
      />
    </section>
  );
}
