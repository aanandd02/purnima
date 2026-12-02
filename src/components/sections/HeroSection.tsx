"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { ChevronDown, Sparkles, BookOpen } from "lucide-react";
import Image from "next/image";
import { heroImage, heroLeftImage, heroRightImage } from "@/lib/images";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { scrollToTarget } from "@/hooks/useSmoothScroll";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const leftScrollY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const rightScrollY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.1]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  // Zero-rerender mouse parallax & spotlight
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(40);

  const smoothX = useSpring(pointerX, { stiffness: 75, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 75, damping: 20 });

  const spotlightBg = useMotionTemplate`radial-gradient(650px circle at ${spotX}% ${spotY}%, rgba(212,175,55,0.14) 0%, rgba(232,180,184,0.05) 38%, transparent 72%)`;

  const leftParallaxX = useTransform(smoothX, [0, 1], [22, -22]);
  const leftParallaxY = useTransform(smoothY, [0, 1], [16, -16]);
  const rightParallaxX = useTransform(smoothX, [0, 1], [-26, 26]);
  const rightParallaxY = useTransform(smoothY, [0, 1], [-18, 18]);
  const centerParallaxX = useTransform(smoothX, [0, 1], [-10, 10]);
  const centerParallaxY = useTransform(smoothY, [0, 1], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerX.set(nx);
    pointerY.set(ny);
    spotX.set(nx * 100);
    spotY.set(ny * 100);
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative min-h-[100dvh] pt-16 pb-20 sm:py-0 flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 gradient-luxury-bg"
      />

      {/* Luminous Purnima (Full Moon) Celestial Glow */}
      <div
        className="absolute top-[22%] sm:top-[26%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(248,232,166,0.12) 0%, rgba(232,180,184,0.06) 38%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Interactive Cursor Spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: spotlightBg }}
        aria-hidden="true"
      />

      {/* Floating Particles */}
      <FloatingParticles count={65} speed={0.22} maxSize={2.4} />

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-4 w-full h-full container-responsive"
      >
        {/* Floating Side Medallions (Depth Parallax instead of dizzy spin) */}
        <div className="absolute inset-0 pointer-events-none hidden sm:flex justify-between items-center px-4 md:px-10 w-full h-full max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: -30 }}
            animate={{ opacity: 0.5, scale: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 2.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: leftScrollY, x: leftParallaxX }}
            whileHover={{ opacity: 0.88, scale: 1.05 }}
            className="pointer-events-auto relative w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border border-gold/25 glow-gold transition-opacity duration-500 flex-shrink-0"
          >
            <motion.div
              style={{ y: leftParallaxY }}
              className="relative w-full h-full animate-float"
            >
              <Image
                src={heroLeftImage.src}
                alt={heroLeftImage.alt}
                fill
                className="object-cover object-[50%_20%] scale-105"
                sizes="(max-width: 1024px) 144px, 176px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 30 }}
            animate={{ opacity: 0.5, scale: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 2.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: rightScrollY, x: rightParallaxX }}
            whileHover={{ opacity: 0.88, scale: 1.05 }}
            className="pointer-events-auto relative w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 rounded-full overflow-hidden border border-rose-gold/25 glow-rose transition-opacity duration-500 flex-shrink-0"
          >
            <motion.div
              style={{ y: rightParallaxY, animationDelay: "1.8s" }}
              className="relative w-full h-full animate-float"
            >
              <Image
                src={heroRightImage.src}
                alt={heroRightImage.alt}
                fill
                className="object-cover object-[50%_20%] scale-105"
                sizes="(max-width: 1024px) 160px, 192px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </motion.div>
          </motion.div>
        </div>

        {/* Centerpiece */}
        <div className="relative z-20 flex flex-col items-center">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 px-4 py-1.5 rounded-full glass border border-gold/25 text-[10px] uppercase tracking-[0.26em] text-gold/90 font-body"
          >
            Dedicated To One Beautiful Soul
          </motion.div>

          {/* Hero Portrait with Dual Filigree Orbital Rings */}
          <motion.div
            initial={{ opacity: 0, scale: 0.84 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 1.95, ease: [0.16, 1, 0.3, 1] }}
            style={{
              scale: portraitScale,
              x: centerParallaxX,
              y: centerParallaxY,
            }}
            className="relative mb-3 sm:mb-4"
          >
            {/* Outer counter-rotating orbital ring */}
            <svg
              viewBox="0 0 300 300"
              className="absolute -inset-5 w-[calc(100%+40px)] h-[calc(100%+40px)] pointer-events-none animate-spin-reverse-slow"
              aria-hidden="true"
            >
              <circle
                cx="150"
                cy="150"
                r="146"
                fill="none"
                stroke="rgba(232,180,184,0.22)"
                strokeWidth="1"
                strokeDasharray="2 8"
              />
            </svg>

            {/* Inner rotating gold ring */}
            <svg
              viewBox="0 0 300 300"
              className="absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] pointer-events-none animate-spin-slow"
              aria-hidden="true"
            >
              <circle
                cx="150"
                cy="150"
                r="146"
                fill="none"
                stroke="rgba(212,175,55,0.36)"
                strokeWidth="1"
                strokeDasharray="18 10 3 10"
              />
            </svg>

            {/* Ambient Halo */}
            <div className="absolute -inset-4 rounded-full bg-gold/15 blur-2xl animate-pulse-glow pointer-events-none" />

            {/* Mobile-only delicate orbiting photo lockets */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 0.72, scale: 1 }}
              transition={{ duration: 1, delay: 2.2 }}
              className="sm:hidden absolute -left-11 top-2 w-11 h-11 rounded-full overflow-hidden border border-gold/40 glow-gold pointer-events-none animate-float"
            >
              <Image
                src={heroLeftImage.src}
                alt=""
                fill
                className="object-cover object-[50%_20%]"
                sizes="44px"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 0.72, scale: 1 }}
              transition={{ duration: 1, delay: 2.3 }}
              style={{ animationDelay: "1.6s" }}
              className="sm:hidden absolute -right-11 bottom-2 w-11 h-11 rounded-full overflow-hidden border border-rose-gold/40 glow-rose pointer-events-none animate-float"
            >
              <Image
                src={heroRightImage.src}
                alt=""
                fill
                className="object-cover object-[50%_20%]"
                sizes="44px"
              />
            </motion.div>

            <div className="relative w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-gold/50 glow-gold mx-auto">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                className="object-cover object-[50%_18%]"
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 128px, (max-width: 768px) 144px, 160px"
              />
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24, letterSpacing: "0.14em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.02em" }}
            transition={{ duration: 1.1, delay: 2.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-fluid-h1 font-bold mb-2 md:mb-3 w-full text-center"
          >
            <span className="inline-block gradient-gold-shimmer drop-shadow-[0_0_28px_rgba(212,175,55,0.38)]">
              Purnima
            </span>
          </motion.h1>

          {/* Subtitle with Blur-to-Sharp Word Stagger */}
          <p className="font-display text-fluid-h3 text-rose-gold/95 italic max-w-2xl mx-auto w-full text-center">
            <AnimatedText
              text="You are the most beautiful chapter of my life."
              delay={2.35}
              staggerDelay={0.055}
              immediate
            />
          </p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 2.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-1.5 text-[11px] sm:text-xs font-body text-muted/85 tracking-wide max-w-sm mx-auto"
          >
            Like the full moon, you quietly illuminate every night of mine.
          </motion.p>

          {/* Luxury CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 2.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 mt-5 sm:mt-6 w-full"
          >
            <motion.a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#about");
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative overflow-hidden w-full max-w-[235px] sm:w-auto justify-center min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/50 bg-gold/12 text-gold hover:bg-gold/20 transition-colors duration-300 font-body text-[11px] sm:text-xs tracking-[0.2em] uppercase shadow-[0_0_24px_rgba(212,175,55,0.2)]"
            >
              <Sparkles className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
              Explore Our Story
            </motion.a>

            <motion.a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#gallery");
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative overflow-hidden w-full max-w-[235px] sm:w-auto justify-center min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-full border border-rose-gold/45 bg-rose-gold/8 text-rose-gold hover:bg-rose-gold/15 transition-colors duration-300 font-body text-[11px] sm:text-xs tracking-[0.2em] uppercase"
            >
              <BookOpen className="w-3.5 h-3.5 group-hover:-rotate-6 transition-transform" />
              View Memories
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator (kept cleanly above mobile ChapterNav pill) */}
      <motion.button
        type="button"
        onClick={() => scrollToTarget("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.1, duration: 0.8 }}
        className="hidden sm:flex xl:flex absolute bottom-[4.75rem] xl:bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 cursor-pointer group"
        aria-label="Scroll to first chapter"
      >
        <span className="text-muted/60 group-hover:text-gold transition-colors text-[10px] tracking-[0.28em] uppercase font-body">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-gold/60 group-hover:text-gold transition-colors" />
        </motion.div>
      </motion.button>
    </section>
  );
}
