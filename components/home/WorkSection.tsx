"use client";
import { picsumUrl, works } from "@/lib/data";
import SectionTitle from "../common/SectionTitle";
import SectionWrapper from "../common/SectionWrapper";
import UnderlineLink from "@/components/framer/underline-link";
import WorkCard from "@/components/framer/work-card-component";

export default function WorkSection() {
  const featuredWorks = works.slice(0, 4);

  return (
    <SectionWrapper className="border-t border-border">
      <div className='flex items-end justify-between flex-wrap gap-2 mb-5'>
        <SectionTitle text='Selected Works' as='h2' />
        <div className='md:block hidden'>
          <UnderlineLink.Responsive text='See all works' link='/works' />
        </div>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-5 xl:gap-y-15'>
        {featuredWorks.map((work) => (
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
      <div className='block md:hidden pt-5'>
        <UnderlineLink.Responsive text='See all works' link='/works' />
      </div>
    </SectionWrapper>
  );
}
