"use client";

const CONTACT = {
  description:
    "Let's create something meaningful together. I'd love to hear about your project, big or small.",
  email: {
    label: "tbaoson5525@gmail.com",
    href: "mailto:tbaoson5525@gmail.com",
  },
  phone: { label: "+84 928 811 301", href: "tel:+525573912486" },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/t_baoson/" },
    { label: "Facebook", href: "https://www.facebook.com/baoson.tran.399/" },
    { label: "Linkedin", href: "https://www.linkedin.com/in/tbaoson/" },
  ],
  image:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format",
};

export default function ContactPage() {
  return (
    <section className='relative z-20 w-full min-h-screen bg-bg border-t border-border pt-page-top pb-section-y'>
      <div className='section-wrap h-full'>
        <div className='flex flex-col xl:flex-row gap-10 items-start h-full'>
          {/* ── LEFT: content ── */}
          <div className='flex flex-col gap-10 flex-1'>
            <h1 className='text-h1'>Contact</h1>

            <div className='flex flex-col md:flex-row gap-10'>
              {/* Description */}
              <p className='text-body flex-1 max-w-91.5'>
                {CONTACT.description}
              </p>

              {/* Info columns */}
              <div className='flex flex-col gap-10 flex-1'>
                {/* Email & Phone */}
                <div className='flex flex-col gap-1'>
                  <span
                    className='text-body-upper'
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Email &amp; Phone
                  </span>
                  <a
                    href={CONTACT.email.href}
                    target='_blank'
                    rel='noreferrer'
                    className='text-body hover:opacity-60 transition-opacity'
                  >
                    {CONTACT.email.label}
                  </a>
                  <a
                    href={CONTACT.phone.href}
                    target='_blank'
                    rel='noreferrer'
                    className='text-body hover:opacity-60 transition-opacity'
                  >
                    {CONTACT.phone.label}
                  </a>
                </div>

                {/* Socials */}
                <div className='flex flex-col gap-1'>
                  <span
                    className='text-body-upper'
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Socials
                  </span>
                  {CONTACT.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target='_blank'
                      rel='noreferrer'
                      className='text-body hover:opacity-60 transition-opacity'
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: image ── */}
          <div className='w-full xl:w-[calc(50%-20px)] xl:flex-none'>
            <img
              src={CONTACT.image}
              alt='Contact'
              className='w-full h-auto object-cover'
              style={{ aspectRatio: "0.8" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
