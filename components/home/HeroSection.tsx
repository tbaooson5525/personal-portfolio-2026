"use client";
import { useTransform, motion, useMotionTemplate, MotionValue } from "unframer";
import ImageMouseTrail from "./MouseTrail";
import { INTRO_ANIMATION } from "@/lib/animation";
import { INFORMATION } from "@/lib/data";

const TRAIL_IMAGES = [
  "https://images.unsplash.com/photo-1709949908058-a08659bfa922?q=80&w=1200&auto=format",
  "https://images.unsplash.com/photo-1548192746-dd526f154ed9?q=80&w=1200&auto=format",
  "https://images.unsplash.com/photo-1693581176773-a5f2362209e6?q=80&w=1200&auto=format",
  "https://images.unsplash.com/photo-1584043204475-8cc101d6c77a?q=80&w=1200&auto=format",
  "https://images.unsplash.com/photo-1709949908058-a08659bfa922?q=80&w=1200&auto=format",
  "https://images.unsplash.com/photo-1518599904199-0ca897819ddb?q=80&w=1200&auto=format",
  "https://images.unsplash.com/photo-1706049379414-437ec3a54e93?q=80&w=1200&auto=format",
  "https://images.unsplash.com/photo-1709949908219-fd9046282019?q=80&w=1200&auto=format",
  "https://images.unsplash.com/photo-1508873881324-c92a3fc536ba?q=80&w=1200&auto=format",
];

const parts = INFORMATION.name.split(/\s+/);
const name = parts.map((word, i) => ({
  text: i < parts.length - 1 ? word + "\u00a0" : word,
  delay: 0.6 + i * 0.1,
}));
export default function HeroSection({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const blurPx = useTransform(scrollYProgress, [0, 0.4], [0, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [1, 0.6]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  return (
    <section className='sticky top-0 flex items-center h-screen justify-center bg-bg overflow-hidden w-screen'>
      <ImageMouseTrail
        items={TRAIL_IMAGES}
        maxNumberOfImages={500}
        distance={20}
        imgClass='sm:w-40 w-28 sm:h-48 h-36'
        fadeAnimation
      >
        <motion.div
          className='flex flex-col items-center gap-5 w-full px-10 max-w-480 relative pointer-events-none'
          style={{ filter, scale, transformOrigin: "center center" }}
        >
          <h1 className='font-medium [font-size:var(--big-text-size)] leading-none tracking-(--letter-spacing-tight) uppercase text-center text-(--text-primary) w-full'>
            {name.map(({ text, delay }) => (
              <motion.span
                key={text}
                {...INTRO_ANIMATION}
                transition={{ duration: 1.8, delay }}
              >
                {text}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className='[font-size:var(--body-uppercase-size)] leading-[120%] tracking-(--letter-spacing-body) uppercase text-center text-(--text-secondary) w-full'
            {...INTRO_ANIMATION}
            transition={{ duration: 1.8, delay: 0.9 }}
          >
            {INFORMATION.title[0]} from {INFORMATION.location.city}
          </motion.p>
        </motion.div>
      </ImageMouseTrail>
    </section>
  );
}
