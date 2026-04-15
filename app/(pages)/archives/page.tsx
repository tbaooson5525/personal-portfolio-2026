"use client";
import { INTRO_ANIMATION } from "@/lib/animation";
import { useRef } from "react";
import { motion, AnimatePresence, useInView } from "unframer";
import ArchiveItem from "@/components/framer/archive-item-component";
import SectionTitle from "@/components/common/SectionTitle";
import SectionWrapper from "@/components/common/SectionWrapper";
import { useLightbox } from "@/lib/hooks";
import Lightbox from "@/components/archives/LightBox";
import { WORKS } from "@/lib/data";

export default function ArchivesPage() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const archiveItems = WORKS.filter((w) => w.category === "Personal Project");
  const total = archiveItems.length;
  const { isOpen, index, openAt, close, prev, next } = useLightbox(total);

  return (
    <>
      <SectionWrapper
        className='border-t border-border pt-page-top pb-section-y'
        innerClassName='flex flex-col gap-5'
      >
        <SectionTitle text='The Archives' as='h1' />

        <div
          ref={ref}
          className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-2.5 gap-y-15'
        >
          {archiveItems.map((item, i) => (
            <motion.div
              initial={INTRO_ANIMATION.initial}
              animate={
                isInView ? INTRO_ANIMATION.animate : INTRO_ANIMATION.initial
              }
              transition={{ duration: 1.4, delay: 0.1 + i * 0.2 }}
              key={item.slug}
            >
              <ArchiveItem.Responsive
                title={item.title}
                image={{
                  src: item.images[0],
                  alt: item.title,
                }}
                videoVisible={false}
                imageOverlay={() => openAt(i)}
                className='w-full!'
              />
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <AnimatePresence>
        {isOpen && (
          <Lightbox
            items={archiveItems}
            index={index}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </>
  );
}
