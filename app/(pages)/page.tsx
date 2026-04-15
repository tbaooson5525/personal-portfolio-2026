"use client";
import { useRef } from "react";
import { useScroll } from "unframer";
import HeroSection from "@/components/home/HeroSection";
import WorkSection from "@/components/home/WorkSection";
import ServiceSection from "@/components/home/ServiceSection";
import AboutSection from "@/components/home/AboutSection";

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef}>
      <HeroSection scrollYProgress={scrollYProgress} />
      <WorkSection />
      {/* <ServiceSection /> */}
      <AboutSection />
    </div>
  );
}
