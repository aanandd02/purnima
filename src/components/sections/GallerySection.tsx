"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { LayoutGrid, GalleryHorizontalEnd } from "lucide-react";
import { allImages } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/ui/Lightbox";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { cn } from "@/lib/utils";

export function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"masonry" | "strip">("masonry");

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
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

        {/* View Mode Switcher */}
        <div className="flex justify-center mb-5">
          <div className="inline-flex items-center p-1 rounded-full glass border border-gold/20 gap-1">
            <button
              type="button"
              onClick={() => setViewMode("masonry")}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.18em] font-body transition-all cursor-pointer",
                viewMode === "masonry"
                  ? "bg-gold/20 text-gold border border-gold/30"
                  : "text-muted hover:text-white"
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Editorial Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("strip")}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.18em] font-body transition-all cursor-pointer",
                viewMode === "strip"
                  ? "bg-gold/20 text-gold border border-gold/30"
                  : "text-muted hover:text-white"
              )}
            >
              <GalleryHorizontalEnd className="w-3.5 h-3.5" />
              Cinema Strip
            </button>
          </div>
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
                  onClick={() => openLightbox(index)}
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

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-3.5 pointer-events-none">
                    <h3 className="font-display text-xs sm:text-sm text-white font-semibold mb-0.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-75">
                      {image.caption}
                    </h3>
                    <p className="text-gold/90 font-body text-[9px] uppercase tracking-[0.2em] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-150">
                      Open Frame
                    </p>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Horizontal Cinema Filmstrip */
          <div className="flex gap-4 sm:gap-5 overflow-x-auto pb-5 snap-x snap-mandatory">
            {allImages.map((image, index) => (
              <motion.button
                key={image.src}
                type="button"
                data-cursor="View"
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                onClick={() => openLightbox(index)}
                className="snap-center flex-shrink-0 w-[55vw] sm:w-[220px] md:w-[250px] text-left group relative rounded-2xl overflow-hidden glass border border-gold/20 cursor-pointer"
              >
                <div className="relative w-full aspect-[3/4] overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    sizes="(max-width: 640px) 55vw, 250px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-3.5">
                    <span className="text-[9px] uppercase tracking-[0.22em] text-gold/80 font-body">
                      Frame {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="font-display text-sm sm:text-base text-white font-semibold mt-0.5">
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
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
