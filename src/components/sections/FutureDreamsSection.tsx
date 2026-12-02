"use client";

import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import {
  Compass,
  Home,
  Heart,
  Sparkles,
  TrendingUp,
  CalendarDays,
  Check,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const dreams = [
  {
    icon: Compass,
    title: "Travel Together",
    description:
      "Exploring hidden corners of the world, making every new landscape a backdrop for our love.",
    gradient: "from-amber-500/20 to-gold/20",
  },
  {
    icon: Home,
    title: "Build Our Home",
    description:
      "Creating a sanctuary filled with warmth, endless laughter, and beautiful quiet moments.",
    gradient: "from-rose-gold/20 to-rose-500/20",
  },
  {
    icon: Heart,
    title: "Create Beautiful Memories",
    description:
      "Capturing simple daily joys and turning them into timeless treasures of our life path.",
    gradient: "from-pink-500/20 to-soft-pink/20",
  },
  {
    icon: Sparkles,
    title: "Support Each Other",
    description:
      "Standing hand in hand through every challenge, being each other's greatest strength and shelter.",
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    icon: TrendingUp,
    title: "Grow Together",
    description:
      "Encouraging each other to reach new heights, learning and evolving side by side every single day.",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    icon: CalendarDays,
    title: "Grow Old Together",
    description:
      "Walking hand in hand toward a beautiful sunset, sharing a lifetime of stories and love.",
    gradient: "from-gold/20 to-rose-gold/20",
  },
];

function DreamCard({
  dream,
  index,
  wished,
  onToggle,
}: {
  dream: (typeof dreams)[0];
  index: number;
  wished: boolean;
  onToggle: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rxRaw, { stiffness: 240, damping: 20 });
  const rotateY = useSpring(ryRaw, { stiffness: 240, damping: 20 });

  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(212,175,55,0.16), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rxRaw.set(-(py - 0.5) * 14);
    ryRaw.set((px - 0.5) * 14);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rxRaw.set(0);
    ryRaw.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={onToggle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-pressed={wished}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "text-left glass rounded-2xl p-3.5 sm:p-4 cursor-pointer relative overflow-hidden transition-[border-color,box-shadow] duration-300 border group h-full w-full",
        wished
          ? "border-gold/55 shadow-[0_0_28px_rgba(212,175,55,0.22)]"
          : "border-white/10 hover:border-gold/35 hover:shadow-[0_0_24px_rgba(212,175,55,0.14)]"
      )}
    >
      {/* Dynamic holographic glare */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: glareBg }}
      />

      {/* Ambient corner aura */}
      <span
        className={cn(
          "block absolute -right-20 -top-20 w-40 h-40 rounded-full blur-[40px] opacity-15 group-hover:opacity-35 transition-opacity duration-500 bg-gradient-to-br pointer-events-none",
          dream.gradient
        )}
      />

      <span className="relative z-10 flex flex-col h-full justify-between">
        <span className="block">
          <span className="flex items-center justify-between mb-3">
            <span className="w-9 h-9 rounded-xl bg-white/5 border border-gold/15 flex items-center justify-center group-hover:bg-gold/15 transition-colors duration-300">
              <dream.icon className="w-4 h-4 text-gold group-hover:scale-110 transition-transform duration-300" />
            </span>

            <span
              className={cn(
                "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-[0.18em] font-body transition-all",
                wished
                  ? "bg-gold/20 text-gold border border-gold/35"
                  : "bg-white/5 text-muted/85 border border-white/10 sm:border-transparent sm:opacity-0 sm:group-hover:opacity-100"
              )}
            >
              {wished ? (
                <>
                  <Check className="w-3 h-3" />
                  Wished
                </>
              ) : (
                "Tap to Wish"
              )}
            </span>
          </span>

          <span className="block font-display text-fluid-h3 font-bold text-white mb-1.5">
            {dream.title}
          </span>

          <span className="block text-muted text-fluid-p leading-relaxed font-body">
            {dream.description}
          </span>
        </span>

        <span className="block absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-r border-b border-white/10 group-hover:border-gold/35 transition-colors duration-300" />
      </span>
    </motion.button>
  );
}

export function FutureDreamsSection() {
  const [wishedIndices, setWishedIndices] = useState<number[]>([]);

  const toggleWish = (idx: number) => {
    setWishedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const allWished = wishedIndices.length === dreams.length;

  return (
    <section id="dreams" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary/15 to-primary" />
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-rose-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full container-responsive">
        <SectionHeading
          eyebrow="Chapter VI · Tomorrow"
          title="Our Future Dreams"
          subtitle="A canvas of beautiful aspirations we will paint together, hand in hand. Tap any card to seal a wish."
        />

        {/* Wish Progress Pill */}
        <div className="flex justify-center mb-5">
          <div
            className={cn(
              "inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.22em] font-body border transition-all duration-500",
              allWished
                ? "bg-gold/20 border-gold/50 text-gold shadow-[0_0_24px_rgba(212,175,55,0.28)]"
                : "glass border-gold/20 text-muted/85"
            )}
          >
            <Sparkles className="w-3 h-3 text-gold" />
            {allWished
              ? "All 6 Dreams Sealed Forever ✨"
              : `${wishedIndices.length} / ${dreams.length} Dreams Wished`}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 w-full auto-rows-fr">
          {dreams.map((dream, index) => (
            <DreamCard
              key={dream.title}
              dream={dream}
              index={index}
              wished={wishedIndices.includes(index)}
              onToggle={() => toggleWish(index)}
            />
          ))}
        </div>

        <AnimatePresence>
          {allWished && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl mx-auto text-center px-4 py-3 rounded-2xl glass border border-gold/35 shadow-[0_0_24px_rgba(212,175,55,0.16)]"
            >
              <p className="font-handwritten text-lg sm:text-xl text-gold">
                &ldquo;Every single one of these dreams is already written in my prayers for us, Purnima.&rdquo; ✨
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
