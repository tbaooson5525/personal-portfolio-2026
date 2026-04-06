"use client";
import { categories, picsumUrl, works } from "@/lib/data";
import { useState } from "react";
import Tab from "@/components/framer/tab";
import WorkCard from "@/components/framer/work-card-component";
import SectionTitle from "@/components/common/SectionTitle";
import SectionWrapper from "@/components/common/SectionWrapper";

export default function WorksPage() {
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

      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-5 xl:gap-y-15'>
        {filtered.map((work) => (
          <WorkCard.Responsive
            key={work.slug}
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
