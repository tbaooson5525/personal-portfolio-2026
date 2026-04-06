"use client";
import { cn } from "@/lib/utils";
import { useRef } from "react";
import { motion, useInView } from "unframer";

const INTRO_INITIAL = {
  opacity: 0.001,
  filter: "blur(10px)",
  transform: "matrix(0.95, 0, 0, 0.95, 0, 10)",
};
const INTRO_ANIMATE = {
  opacity: 1,
  filter: "blur(0px)",
  transform: "matrix(0.95, 0, 0, 0.95, 0, 10)",
};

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
          initial={INTRO_INITIAL}
          animate={inView ? INTRO_ANIMATE : INTRO_INITIAL}
          transition={{ duration: 1.8, delay: 0.5 + i * 0.1 }}
        >
          {word}
          {i < words.length - 1 && " "}
        </motion.span>
      ))}
    </Tag>
  );
}
