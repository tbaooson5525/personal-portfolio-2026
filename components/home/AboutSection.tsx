import { picsumUrl } from "@/lib/data";
import SectionTitle from "../common/SectionTitle";
import SectionWrapper from "../common/SectionWrapper";
type AboutItem =
  | {
      label: string;
      type: "text";
      content: string;
    }
  | {
      label: string;
      type: "list";
      content: string[];
    };

const ABOUT_ITEMS: AboutItem[] = [
  {
    label: "What I do",
    type: "text",
    content:
      "I help brands find clarity and express it through strong, thoughtful design.",
  },
  {
    label: "My background",
    type: "text",
    content:
      "Originally from CDMX, I've been designing identities for 7+ years...",
  },
  {
    label: "My approach",
    type: "text",
    content: "I believe good design starts with empathy...",
  },
  {
    label: "Career",
    type: "list",
    content: [
      "(2017 - 2019) Junior Designer at Estudio 74",
      "(2019 - 2021) Brand Designer at Casa Taller",
      "(2021 – 2023) Lead Designer at Forma.mx",
      "(2023 – now) Independent Brand Designer",
    ],
  },
];

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className='flex flex-col md:flex-row gap-1 items-start'>
      <span className='text-body-upper w-full md:w-1/3 shrink-0 text-(--text-secondary)'>
        {label}
      </span>
      <div className='text-body text-(--text-primary)'>{children}</div>
    </div>
  );
}

export default function AboutSection() {
  return (
    <SectionWrapper
      className='border-b border-border'
      innerClassName='flex justify-center'
    >
      <div className='flex flex-wrap gap-10 justify-between items-start w-87.5 md:w-full'>
        {/* Left */}
        <div className='flex-1 basis-100 w-full md:max-w-170 flex flex-col gap-10'>
          <SectionTitle text='About me' as='h2' />

          {ABOUT_ITEMS.map((item) => (
            <InfoRow key={item.label} label={item.label}>
              {item.type === "text" ? (
                item.content
              ) : (
                <div className='flex flex-col gap-0.5'>
                  {item.content.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
              )}
            </InfoRow>
          ))}
        </div>

        {/* Right */}
        <div className='md:flex-none md:basis-65 overflow-hidden'>
          <img
            src={picsumUrl("portrait-01", 400, 500)}
            alt='Bao Son Tran'
            className='w-full h-auto object-cover'
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
