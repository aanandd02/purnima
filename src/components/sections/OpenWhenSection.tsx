"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { OpenWhenEnvelopes } from "@/components/ui/OpenWhenEnvelopes";

export function OpenWhenSection() {
  return (
    <section
      id="open-when"
      className="section-padding relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary/15 to-primary" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-rose-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full container-responsive">
        <SectionHeading
          eyebrow="Chapter III · Secret Notes"
          title="Open When..."
          subtitle="Little sealed notes for your heart. Open only when the moment feels right."
        />

        <OpenWhenEnvelopes />
      </div>
    </section>
  );
}
