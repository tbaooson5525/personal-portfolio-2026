"use client";

import SectionTitle from "@/components/common/SectionTitle";
import SectionWrapper from "@/components/common/SectionWrapper";
import { CONTACT } from "@/lib/data";
import { motion } from "framer-motion";
import { INTRO_ANIMATION } from "@/lib/animation";

interface InfoGroupProps {
  heading: string;
  links: { label: string; href: string }[];
  headingDelay: number;
  linkBaseDelay: number;
}

function InfoGroup({
  heading,
  links,
  headingDelay,
  linkBaseDelay,
}: InfoGroupProps) {
  return (
    <div className='flex flex-col gap-1'>
      <motion.span
        initial={INTRO_ANIMATION.initial}
        animate={INTRO_ANIMATION.animate}
        transition={{ duration: 1.4, delay: headingDelay }}
        className='text-body-upper text-[--text-secondary]'
      >
        {heading}
      </motion.span>
      {links.map(({ label, href }, i) => (
        <motion.a
          key={label}
          href={href}
          target='_blank'
          rel='noreferrer'
          className='text-body hover:opacity-60 transition-opacity'
          initial={INTRO_ANIMATION.initial}
          animate={INTRO_ANIMATION.animate}
          transition={{ duration: 1.4, delay: linkBaseDelay + i * 0.1 }}
        >
          {label}
        </motion.a>
      ))}
    </div>
  );
}

export default function ContactPage() {
  return (
    <SectionWrapper
      className='border-b border-border pt-page-top pb-section-y'
      innerClassName='h-full'
    >
      <div className='flex flex-col md:flex-row gap-10 items-start h-full'>
        {/* LEFT: content */}
        <div className='flex flex-col gap-10 flex-1'>
          <SectionTitle text='Contact' as='h1' />

          <div className='flex flex-col md:flex-row gap-10'>
            <motion.p
              initial={INTRO_ANIMATION.initial}
              animate={INTRO_ANIMATION.animate}
              transition={{ duration: 1.4, delay: 0.4 }}
              className='text-body flex-1 max-w-91.5'
            >
              {CONTACT.description}
            </motion.p>

            <div className='flex flex-col gap-10 flex-1'>
              <InfoGroup
                heading='Email & Phone'
                links={[CONTACT.email, CONTACT.phone]}
                headingDelay={0.5}
                linkBaseDelay={0.6}
              />
              <InfoGroup
                heading='Socials'
                links={CONTACT.socials}
                headingDelay={0.7}
                linkBaseDelay={0.8}
              />
            </div>
          </div>
        </div>

        <motion.div
          initial={INTRO_ANIMATION.initial}
          animate={INTRO_ANIMATION.animate}
          transition={{ duration: 1.4, delay: 0.2 }}
          className='w-full aspect-4/5 md:max-w-[40%] overflow-hidden'
        >
          <img
            src={CONTACT.image}
            alt='Contact'
            className='w-full h-full object-cover'
          />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
