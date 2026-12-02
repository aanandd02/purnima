"use client";

import { MotionConfig } from "framer-motion";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { ChapterNav } from "@/components/layout/ChapterNav";
import { TopBar } from "@/components/layout/TopBar";

// Section Components
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutHerSection } from "@/components/sections/AboutHerSection";
import { LoveLetterSection } from "@/components/sections/LoveLetterSection";
import { OpenWhenSection } from "@/components/sections/OpenWhenSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { FutureDreamsSection } from "@/components/sections/FutureDreamsSection";
import { ReasonsSection } from "@/components/sections/ReasonsSection";
import { FinalLoveSection } from "@/components/sections/FinalLoveSection";

export default function Home() {
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      {/* Cinematic Loading Overlay */}
      <LoadingScreen />

      {/* Premium Ambient & Navigation Utilities */}
      <ScrollProgress />
      <CursorGlow />
      <TopBar />
      <ChapterNav />

      {/* Main Love Story Layout */}
      <main className="relative min-h-screen overflow-x-hidden bg-primary w-full flex flex-col">
        <HeroSection />
        <AboutHerSection />
        <LoveLetterSection />
        <OpenWhenSection />
        <GallerySection />
        <TimelineSection />
        <QuoteSection />
        <FutureDreamsSection />
        <ReasonsSection />
        <FinalLoveSection />
      </main>
    </MotionConfig>
  );
}
