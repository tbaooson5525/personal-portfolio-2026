"use client";
import { categories, picsumUrl, works } from "@/lib/data";
import { motion, useInView } from "framer-motion";
import { useState, useRef } from "react";
import Tab from "@/components/framer/tab";
import WorkCard from "@/components/framer/work-card-component";
import SectionTitle from "@/components/common/SectionTitle";
import SectionWrapper from "@/components/common/SectionWrapper";
import { INTRO_ANIMATION } from "@/lib/animation";

export default function WorksPage() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);
  const [activeTab, setActiveTab] = useState("All Works");
  const filtered = works.filter((w) =>
    activeTab === "All Works" ? true : w.category === activeTab.toLowerCase(),
  );

  return (
    <SectionWrapper
      className='border-t border-border pt-page-top pb-section-y'
      innerClassName=' flex flex-col gap-10'
    >
      {/* Title */}
      <SectionTitle text='Works' as='h1' />

      {/* Tab filters */}
      <div className='flex flex-wrap gap-5 items-center'>
        {categories.map((cat) => (
          <Tab
            key={cat}
            title={cat}
            variant={activeTab == cat ? "Active" : "Inactive"}
            click={() => setActiveTab(cat)}
          />
        ))}
      </div>

      <div
        ref={ref}
        className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-5 xl:gap-y-15 justify-items-stretch'
      >
        {filtered.map((work, i) => (
          <motion.div
            key={work.slug}
            initial={INTRO_ANIMATION.initial}
            animate={
              isInView ? INTRO_ANIMATION.animate : INTRO_ANIMATION.initial
            }
            transition={{ duration: 1.4, delay: 0.1 + i * 0.2 }}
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

      {filtered.length === 0 && (
        <p className='text-body text-(--text-secondary) py-10'>
          No works found in this category.
        </p>
      )}
    </SectionWrapper>
  );
}
