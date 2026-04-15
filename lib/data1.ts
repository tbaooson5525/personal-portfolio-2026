export interface Work {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  services: string[];
  role: string;
  client: string;
  imageId: number;
  galleryIds: number[];
  url: string;
  desc: string;
}

export interface Service {
  title: string;
  description: string;
  imageId: number;
}

export const works: Work[] = [
  {
    slug: "nopal",
    title: "Nopal",
    subtitle: "Designing the future of sustainable agriculture",
    year: "2024",
    category: "branding",
    services: ["Brand Identity", "Art Direction"],
    role: "Lead Designer",
    client: "Nopal MX",
    imageId: 10,
    galleryIds: [11, 12, 13, 14],
    url: "",
    desc: "Nopal Tech, a sustainable agriculture SaaS startup, needed a future forward brand identity. I designed a clean, modern logo, visual system for presentations and pitch decks, and website assets that helped position them as leaders in their field.",
  },
  {
    slug: "forma",
    title: "Forma.mx",
    subtitle: "A modern architecture studio identity system",
    year: "2023",
    category: "branding",
    services: ["Brand Identity", "Web Design"],
    role: "Lead Designer",
    client: "Forma Arquitectura",
    imageId: 20,
    galleryIds: [21, 22, 23, 24],
    url: "",
    desc: "",
  },
  {
    slug: "casa-taller",
    title: "Casa Taller",
    subtitle: "Craftsmanship meets contemporary Mexican design",
    year: "2022",
    category: "photography",
    services: ["Art Direction", "Photography"],
    role: "Art Director",
    client: "Casa Taller CDMX",
    imageId: 30,
    galleryIds: [31, 32, 33, 34],
    url: "",
    desc: "",
  },
  {
    slug: "estudio-74",
    title: "Estudio 74",
    subtitle: "Branding for a multidisciplinary creative collective",
    year: "2021",
    category: "motion",
    services: ["Brand Identity", "Motion Design"],
    role: "Designer",
    client: "Estudio 74",
    imageId: 40,
    galleryIds: [41, 42, 43, 44],
    url: "",
    desc: "",
  },
  {
    slug: "verdigris",
    title: "Verdigris",
    subtitle: "Sustainable luxury brand identity and packaging",
    year: "2024",
    category: "branding",
    services: ["Brand Identity", "Packaging"],
    role: "Lead Designer",
    client: "Verdigris Co.",
    imageId: 50,
    galleryIds: [51, 52, 53, 54],
    url: "",
    desc: "",
  },
  {
    slug: "mero",
    title: "Mero",
    subtitle: "Restaurant branding and full visual identity system",
    year: "2023",
    category: "branding",
    services: ["Art Direction", "Brand Identity"],
    role: "Lead Designer",
    client: "Mero Restaurante",
    imageId: 60,
    galleryIds: [61, 62, 63, 64],
    url: "",
    desc: "",
  },
];

export const services: Service[] = [
  {
    title: "Art Direction",
    description:
      "I provide creative leadership to ensure your brand's visuals, photography, and campaigns align beautifully with your identity, guiding every detail for a cohesive, polished result.",
    imageId: 100,
  },
  {
    title: "Brand Identity",
    description:
      "From logo to full brand guidelines, I craft cohesive visual systems that feel authentic, memorable, and built to stand the test of time — honest, beautiful, and yours.",
    imageId: 200,
  },
  {
    title: "Web Design",
    description:
      "Custom website designs built with attention to every detail. Beautiful, intuitive layouts that are fully responsive and optimised for conversion and user experience.",
    imageId: 300,
  },
  {
    title: "Photography",
    description:
      "Commercial and editorial photography that tells your brand's story with clarity and intention — images that resonate, inspire, and elevate your presence.",
    imageId: 400,
  },
  {
    title: "Motion Design",
    description:
      "Bringing your brand to life through thoughtful animation and motion design — from logo animations to full campaign videos with a distinctive visual voice.",
    imageId: 500,
  },
  {
    title: "Packaging",
    description:
      "Packaging design that turns the first impression into a lasting one — crafting tactile, beautiful experiences that make your product irresistible on the shelf.",
    imageId: 600,
  },
];

export const categories = ["All Works", "Branding", "Photography", "Motion"];

export const archiveItems = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: `${String(i + 1).padStart(2, "0")}`,
  imageId: (i + 1) * 7 + 10,
}));

export const CONTACT = {
  description:
    "Let's create something meaningful together. I'd love to hear about your project, big or small.",
  email: {
    label: "tbaoson5525@gmail.com",
    href: "mailto:tbaoson5525@gmail.com",
  },
  phone: { label: "(+84) 928 811 301", href: "tel:+84928811301" },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/t_baoson/" },
    { label: "Facebook", href: "https://www.facebook.com/baoson.tran.399/" },
    { label: "Linkedin", href: "https://www.linkedin.com/in/tbaoson/" },
  ],
  image:
    "https://res.cloudinary.com/dqqi0rutq/image/upload/v1775568011/IMG_9220_trlqi4.jpg",
};

export const PICSUM_BASE = "https://picsum.photos/seed";
export const picsumUrl = (seed: number | string, w: number, h: number) =>
  `${PICSUM_BASE}/${seed}/${w}/${h}`;
