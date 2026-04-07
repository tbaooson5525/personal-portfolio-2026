"use client";
import { picsumUrl, works } from "@/lib/data";
import SectionTitle from "../common/SectionTitle";
import SectionWrapper from "../common/SectionWrapper";
import UnderlineLink from "@/components/framer/underline-link";
import WorkCard from "@/components/framer/work-card-component";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { INTRO_ANIMATION } from "@/lib/animation";

export default function WorkSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const featuredWorks = works.slice(0, 4);

  return (
    <SectionWrapper className='border-t border-border'>
      <div className='flex items-end justify-between flex-wrap gap-2 mb-5'>
        <SectionTitle text='Selected Works' as='h2' />
        <div className='md:block hidden'>
          <UnderlineLink.Responsive text='See all works' link='/works' />
        </div>
      </div>
      <div
        ref={ref}
        className='grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-5 xl:gap-y-15'
      >
        {featuredWorks.map((work, i) => (
          <motion.div
            initial={INTRO_ANIMATION.initial}
            animate={
              isInView ? INTRO_ANIMATION.animate : INTRO_ANIMATION.initial
            }
            transition={{ duration: 1.8, delay: 0.5 + i * 0.2 }}
            key={work.slug}
          >
            <WorkCard.Responsive
              title={work.title}
              subtitle={work.subtitle}
              subtitleVisible={true}
              link={`/works/${work.slug}`}
              thumbnailImage={{
                src: picsumUrl(work.imageId, 800, 600),
                alt: work.title,
              }}
              videoVisible={false}
            />
          </motion.div>
        ))}
      </div>
      <div className='block md:hidden pt-5'>
        <UnderlineLink.Responsive text='See all works' link='/works' />
      </div>
    </SectionWrapper>
  );
}
