"use client";
import HeroSection from "@/components/home/HeroSection";
import UnderlineLink from "@/components/framer/underline-link";
import { picsumUrl, services, works } from "@/lib/data";
import WorkCard from "@/components/framer/work-card-component";
import ServiceHome from "@/components/framer/service-home-component";
import { useRef } from "react";
import { useScroll } from "unframer";

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const featuredWorks = works.slice(0, 4);
  const featuredServices = services.slice(0, 6);
  return (
    <div ref={containerRef}>
      <HeroSection scrollYProgress={scrollYProgress} />
      {/* ── SELECTED WORKS ── */}
      <section className='relative z-20 w-full border-t border-border bg-bg py-section-y'>
        <div className='section-wrap'>
          <div className='flex items-end justify-between flex-wrap gap-2 mb-5'>
            <h2 className='text-h2'>Selected Works</h2>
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
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className='relative z-20 w-full bg-bg py-section-y'>
        <div className='section-wrap'>
          <h2 className='text-h2 mb-5'>Services</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-5'>
            {featuredServices.map((service) => (
              <ServiceHome.Responsive
                key={service.title}
                title={service.title}
                description={service.description}
                image={{
                  src: picsumUrl(service.imageId, 600, 750),
                  alt: service.title,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className='relative z-20 w-full bg-bg py-section-y'>
        <div className='section-wrap flex items-center justify-center flex-col'>
          <div className='flex flex-wrap gap-10 justify-between items-start w-87.5 md:w-full'>
            {/* Left: bio */}
            <div className='flex-1 basis-100 w-full md:max-w-170 flex flex-col gap-10'>
              <h2 className='text-h2'>About me</h2>

              {[
                {
                  label: "What I do",
                  text: "I help brands find clarity and express it through strong, thoughtful design.",
                },
                {
                  label: "My background",
                  text: "Originally from CDMX, I've been designing identities for 7+ years, working with startups, restaurants, hoteliers, and creative founders across Mexico and beyond.",
                },
                {
                  label: "My approach",
                  text: "I believe good design starts with empathy. I ask questions, listen closely, and build brands that feel as good as they look — honest, beautiful, and built to last.",
                },
              ].map(({ label, text }) => (
                <div
                  key={label}
                  className='flex flex-col md:flex-row gap-1 items-start'
                >
                  <span className='text-body-upper w-full md:w-1/3 shrink-0 text-(--text-secondary)'>
                    {label}
                  </span>
                  <span className='text-body text-(--text-primary)'>
                    {text}
                  </span>
                </div>
              ))}

              {/* Career */}
              <div className='flex flex-col md:flex-row gap-1 items-start'>
                <span className='text-body-upper w-full md:w-1/3 shrink-0 text-(--text-secondary)'>
                  Career
                </span>
                <div className='flex flex-col gap-0.5'>
                  {[
                    "(2017 - 2019) Junior Designer at Estudio 74",
                    "(2019 - 2021) Brand Designer at Casa Taller",
                    "(2021 – 2023) Lead Designer at Forma.mx",
                    "(2023 – now) Independent Brand Designer",
                  ].map((line) => (
                    <span
                      key={line}
                      className='text-body text-(--text-primary)'
                    >
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: portrait */}
            <div className='md:flex-none md:basis-65 overflow-hidden'>
              <img
                src={picsumUrl("portrait-01", 400, 500)}
                alt='Bao Son Tran'
                className='w-full h-auto object-cover'
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
