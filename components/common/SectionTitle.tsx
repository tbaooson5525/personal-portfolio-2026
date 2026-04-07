"use client";
import { INTRO_ANIMATION } from "@/lib/animation";
import { cn } from "@/lib/utils";
import { useRef } from "react";
import { motion, useInView } from "unframer";

export default function SectionTitle({
  text,
  className,
  as = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  const words = text.split(/\s+/);
  const Tag = as;
  const baseClass = as === "h1" ? "text-h1" : "text-h2";
  return (
    <Tag ref={ref} className={cn(baseClass, className)}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={INTRO_ANIMATION.initial}
          animate={inView ? INTRO_ANIMATION.animate : INTRO_ANIMATION.initial}
          transition={{ duration: 1.8, delay: 0.2 + i * 0.1 }}
        >
          {word}
          {i < words.length - 1 && " "}
        </motion.span>
      ))}
    </Tag>
  );
}
