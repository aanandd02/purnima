"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
  align?: "center" | "left";
}

export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-6 md:mb-8 flex flex-col w-full",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2.5 inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-gold/25 bg-gold/5 text-[10px] uppercase tracking-[0.26em] text-gold/90 font-body"
        >
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "font-display font-bold gradient-gold-shimmer mb-2.5 text-fluid-h2 w-full",
          align === "center" ? "text-center" : "text-left"
        )}
      >
        {title}
      </motion.h2>

      {/* Ornamental Gold Divider */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "flex items-center gap-3",
          align === "center" ? "mx-auto" : "mr-auto"
        )}
      >
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-gold/70" />
        <span className="w-1.5 h-1.5 rotate-45 border border-gold/80 bg-gold/30 shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
        <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-gold/70" />
      </motion.div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "mt-2.5 text-muted max-w-lg font-body text-fluid-p w-full",
            align === "center" ? "text-center mx-auto" : "text-left mr-auto"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
