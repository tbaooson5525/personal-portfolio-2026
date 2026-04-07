"use client";
import { picsumUrl, type Work } from "@/lib/data";
import WorkCard from "@/components/framer/work-card-component";
import UnderlineLink from "@/components/framer/underline-link";
import SectionTitle from "../common/SectionTitle";

export default function WorkDetail({
  work,
  nextWorks,
}: {
  work: Work;
  nextWorks: Work[];
}) {
  return (
    <div className='w-full bg-bg'>
      {/* ── SECTION HERO ── */}
      <section className='w-full pt-page-top'>
        <div className='section-wrap flex flex-col gap-5'>
          {/* Title + Subtitle */}
          <div className='flex flex-col gap-2.5'>
            <SectionTitle text={work.title} as='h1' />
            <p className='text-body text-(--text-secondary)'>{work.subtitle}</p>
          </div>
          {/* Featured Image */}
          <div className='w-full overflow-hidden'>
            <img
              src={picsumUrl(work.imageId, 1200, 800)}
              alt={work.title}
              className='w-full h-auto object-cover'
            />
          </div>
        </div>
      </section>

      {/* ── SECTION DETAILS ── */}
      <section className='w-full py-section-y border-t border-border'>
        <div className='section-wrap'>
          <div className='flex flex-col md:flex-row gap-10'>
            {/* Left col — meta */}
            <div className='flex-1 flex flex-col gap-10'>
              <div className='flex flex-col gap-1'>
                <span className='text-body-upper text-(--text-secondary)'>
                  Services
                </span>
                <div className='flex flex-col gap-0.5'>
                  {work.services.map((s) => (
                    <span key={s} className='text-body'>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-body-upper text-(--text-secondary)'>
                  Client
                </span>
                <span className='text-body'>{work.client}</span>
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-body-upper text-(--text-secondary)'>
                  Role
                </span>
                <span className='text-body'>{work.role}</span>
              </div>
              <div className='flex flex-col gap-1'>
                <span className='text-body-upper text-(--text-secondary)'>
                  Year
                </span>
                <span className='text-body'>{work.year}</span>
              </div>
            </div>

            {/* Right col — description */}
            <div className='flex-1 flex flex-col gap-10'>
              <div className='flex flex-col gap-1'>
                <span className='text-body-upper text-(--text-secondary)'>
                  Info
                </span>
                <p className='text-body max-w-135'>{work.desc}</p>
              </div>
              <UnderlineLink.Responsive
                text='See live project'
                link={work.url}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION GALLERY ── */}
      <section className='w-full md:pb-section-y'>
        <div className='section-wrap'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-2.5'>
            {work.galleryIds.slice(0, 2).map((id) => (
              <div className='' key={id}>
                <img
                  src={picsumUrl(id, 800, 600)}
                  alt={`${work.title} ${id}`}
                  className='w-full h-auto object-cover'
                />
              </div>
            ))}
            {work.galleryIds[2] && (
              <img
                src={picsumUrl(work.galleryIds[2], 1200, 700)}
                alt={`${work.title} ${work.galleryIds[2]}`}
                className='w-full h-auto object-cover md:col-span-2'
              />
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION NEXT PROJECTS ── */}
      <section
        className='w-full border-t border-border'
        style={{ paddingTop: "160px", paddingBottom: "80px" }}
      >
        <div className='section-wrap flex flex-col gap-5'>
          {/* Heading + link */}
          <div className='flex items-end gap-2 justify-between flex-wrap'>
            <h2 className='text-h2'>Next projects</h2>
            <div className='md:block hidden'>
              <UnderlineLink.Responsive text='See all works' link='/works' />
            </div>
          </div>
          {/* 3 next work cards */}
          <div
            className='grid grid-cols-1 md:grid-cols-3 gap-5'
            suppressHydrationWarning
          >
            {nextWorks.map((w) => (
              <WorkCard.Responsive
                key={w.slug}
                title={w.title}
                subtitle={w.subtitle}
                subtitleVisible={true}
                link={`/works/${w.slug}`}
                thumbnailImage={{
                  src: picsumUrl(w.imageId, 800, 600),
                  alt: w.title,
                }}
                videoVisible={false}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
