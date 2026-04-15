"use client";
import { picsumUrl, services } from "@/lib/data1";
import SectionTitle from "../common/SectionTitle";
import SectionWrapper from "../common/SectionWrapper";
import ServiceHome from "@/components/framer/service-home-component";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { INTRO_ANIMATION } from "@/lib/animation";

export default function ServiceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const featuredServices = services.slice(0, 6);

  return (
    <SectionWrapper>
      <SectionTitle text='Services' className='mb-5' as='h2' />
      <div
        ref={ref}
        className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-5'
      >
        {featuredServices.map((service, i) => (
          <motion.div
            initial={INTRO_ANIMATION.initial}
            animate={
              isInView ? INTRO_ANIMATION.animate : INTRO_ANIMATION.initial
            }
            transition={{ duration: 1.8, delay: 0.5 + i * 0.2 }}
            key={service.title}
          >
            <ServiceHome.Responsive
              title={service.title}
              description={service.description}
              image={{
                src: picsumUrl(service.imageId, 600, 750),
                alt: service.title,
              }}
            />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
