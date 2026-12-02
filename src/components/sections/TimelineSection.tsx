"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  MessageCircle,
  Camera,
  Gem,
  Infinity as InfinityIcon,
  Phone,
  Heart,
  Hourglass,
} from "lucide-react";
import Image from "next/image";
import { timelineImages } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";

const timelineEvents = [
  {
    icon: Camera,
    title: "First Sight (Seeing You in Photos)",
    description:
      "The unforgettable day my family showed me your photo. Your eyes, your simplicity, and that graceful smile completely stole my heart in a single glance.",
  },
  {
    icon: Heart,
    title: "Family's Blessings",
    description:
      "The beautiful moment when my family fell in love with your sweet personality. Seeing everyone so happy made me realize you were the blessing I was waiting for.",
  },
  {
    icon: MessageCircle,
    title: "The First WhatsApp Chat",
    description:
      "Sneaking away to send that first message. A nervous 'hello' that instantly blossomed into long chats, sharing our thoughts and smiles day and night.",
  },
  {
    icon: Phone,
    title: "Secret Phone Calls",
    description:
      "Talking on calls secretly from everyone, holding my breath to hear your sweet voice. Your laughter over the phone made all the distances between us vanish.",
  },
  {
    icon: Hourglass,
    title: "The Sweet Anticipation",
    description:
      "We haven't met in person yet, but talking to you makes me feel so close. Simply looking at your photos fills my heart with the warm dream of our first meeting.",
  },
  {
    icon: Gem,
    title: "The Marriage Talks",
    description:
      "As our families talk about our marriage, my heart holds only one absolute truth: I want to spend the rest of my life only with you, Purnima.",
  },
  {
    icon: InfinityIcon,
    title: "Our Beautiful Forever",
    description:
      "From secret late-night calls to walking hand-in-hand in front of the entire world. A beautiful beginning to our lifetime of togetherness.",
  },
];

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 25%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      id="timeline"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary/10 to-primary" />

      <div className="relative z-10 w-full container-responsive">
        <SectionHeading
          eyebrow="Chapter V · Our Story"
          title="Our Journey Together"
          subtitle="Every milestone of our beautiful love story."
        />

        <div className="relative w-full max-w-4xl mx-auto">
          {/* Center line track */}
          <div className="absolute left-5 md:left-1/2 md:-translate-x-[1px] top-0 bottom-0 w-[2px] bg-white/5" />

          {/* Animated scroll-linked gold spine */}
          <motion.div
            className="absolute left-5 md:left-1/2 md:-translate-x-[1px] top-0 w-[2px] bg-gradient-to-b from-gold via-rose-gold to-gold shadow-[0_0_12px_rgba(212,175,55,0.65)]"
            style={{ height: lineHeight }}
          />

          {/* Glowing Stardust Orb riding the tip of the spine */}
          <motion.div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gold shadow-[0_0_20px_rgba(212,175,55,1)] z-20 pointer-events-none"
            style={{ top: lineHeight }}
            aria-hidden="true"
          />

          <div className="space-y-5 md:space-y-7 w-full">
            {timelineEvents.map((event, index) => {
              const isLeft = index % 2 === 0;
              const image = timelineImages[index];

              return (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative flex items-center gap-4 md:gap-0 w-full max-w-full ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Mobile icon */}
                  <div className="md:hidden flex-shrink-0 relative z-10">
                    <div className="w-10 h-10 rounded-full glass-strong flex items-center justify-center border border-gold/35 glow-gold">
                      <event.icon className="w-4 h-4 text-gold" />
                    </div>
                  </div>

                  {/* Content card */}
                  <div
                    className={`flex-1 min-w-0 md:w-[calc(50%-1.75rem)] ${
                      isLeft
                        ? "md:pr-10 md:text-right"
                        : "md:pl-10 md:text-left"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -3 }}
                      transition={{ type: "spring", stiffness: 280, damping: 22 }}
                      className={`group glass rounded-2xl p-3 sm:p-3.5 hover:border-gold/30 hover:shadow-[0_12px_36px_rgba(212,175,55,0.14)] transition-all duration-300 w-full md:max-w-[360px] break-words ${
                        isLeft ? "md:ml-auto" : "md:mr-auto"
                      }`}
                    >
                      {image && (
                        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-48 rounded-xl overflow-hidden mb-2.5 border border-white/10">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, 360px"
                          />
                        </div>
                      )}

                      <span className="inline-block text-[10px] font-body uppercase tracking-[0.24em] text-gold/75 mb-1">
                        Milestone {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3 className="font-display text-fluid-h3 font-semibold text-white mb-1.5">
                        {event.title}
                      </h3>

                      <p className="text-muted text-fluid-p font-body leading-relaxed break-words">
                        {event.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Desktop center node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 16,
                      }}
                      className="w-10 h-10 rounded-full glass-strong flex items-center justify-center border border-gold/45 glow-gold"
                    >
                      <event.icon className="w-4 h-4 text-gold" />
                    </motion.div>
                  </div>

                  <div className="hidden md:block flex-1 md:w-[calc(50%-1.75rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
