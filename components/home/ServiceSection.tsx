"use client";
import { picsumUrl, services } from "@/lib/data";
import SectionTitle from "../common/SectionTitle";
import SectionWrapper from "../common/SectionWrapper";
import ServiceHome from "@/components/framer/service-home-component";

export default function ServiceSection() {
  const featuredServices = services.slice(0, 6);

  return (
    <SectionWrapper>
      <SectionTitle text='Services' className='mb-5' as='h2' />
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
    </SectionWrapper>
  );
}
