export interface Information {
  name: string;
  title: string[];
  location: { ward: string; city: string };
  quote: string;
  contact: Contact;
  images: string[];
}

export interface Contact {
  email: { label: string; href: string };
  phone: { label: string; href: string };
  socials: { label: string; href: string }[];
}

export const WORK_CATEGORIES = [
  "Professional Project",
  "Freelance Project",
  "Personal Project",
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number];
export interface Work {
  slug: string;
  title: string;
  year: string;
  category: WorkCategory;
  role: string;
  client: string;
  urls: { label: string; href: string }[];
  images: string[];
  techs: string[];
  description: string;
  responsibilities: string[];
}

export interface SkillCategory {
  category: string;
  technologies: string[];
}

export const INFORMATION: Information = {
  name: "Son Tran Bao",
  title: ["Frontend Developer", "Fullstack Developer", "Software Engineer"],
  location: {
    ward: "Phu Thanh",
    city: "Ho Chi Minh City",
  },
  quote: "hohohohoho merry christmas",
  contact: {
    email: {
      label: "tbaoson5525@gmail.com",
      href: "mailto:tbaoson5525@gmail.com",
    },
    phone: {
      label: "(+84) 928 811 301",
      href: "tel:+84928811301",
    },
    socials: [
      { label: "GitHub", href: "https://github.com/tbaooson5525" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/tbaoson/" },
      { label: "Instagram", href: "https://www.instagram.com/t_baoson/" },
      { label: "Facebook", href: "https://www.facebook.com/baoson.tran.399/" },
    ],
  },
  images: [
    "https://res.cloudinary.com/dqqi0rutq/image/upload/v1775568011/IMG_9220_trlqi4.jpg",
  ],
};

export const WORKS: Work[] = [
  {
    slug: "tracelook",
    title: "Tracelook — Product Traceability Platform",
    year: "2024",
    category: "Professional Project",
    role: "Frontend Developer",
    client: "Vietnam Blockchain Corporation",
    urls: [
      { label: "Landing page", href: "https://agitrace.net" },
      { label: "Dashboard", href: "https://account.agitrace.net" },
      { label: "Lookup portal", href: "https://portal.agitrace.net/lookup" },
    ],
    images: [
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1776235641/Screenshot_15-4-2026_134222_agitrace.net_vn71s6.jpg",
    ],
    techs: [
      "React 18",
      "TypeScript",
      "React Router v6",
      "React Query v3",
      "Redux Toolkit",
      "Redux Saga",
      "Axios",
      "i18next",
      "ethers.js",
      "ethereumjs-tx",
      "web3.js",
      "crypto-js",
      "Formik",
      "Yup",
      "Bootstrap",
      "SASS",
      "Socket.io",
      "ApexCharts",
      "QRCode.react",
      "Leaflet",
      "Firebase",
      "Webpack",
    ],
    description:
      "Sole frontend engineer on a blockchain-based product traceability platform, independently owning 3 interconnected sites — admin dashboard, public lookup portal, and marketing landing page — in close collaboration with one backend engineer.",
    responsibilities: [
      "Sole frontend engineer across 3 interconnected sites (admin dashboard, public lookup portal, marketing landing page), independently architecting and delivering the entire frontend from scratch in direct collaboration with one backend engineer",
      "Engineered a multi-role admin dashboard with a full RBAC system — protected routes, session-based auto-logout, and granular permission handling across Manufacturer, Distributor, Retailer, Accountant, Sub Admin, and Admin roles",
      "Owned end-to-end payment integration supporting VNPay, Momo, and PayPal — built the complete order lifecycle from package creation, URL generation, and status tracking to admin payment management UI with filterable request order lists",
      "Integrated blockchain transaction signing using ethers.js and ethereumjs-tx, handling raw transaction payloads and submitting signed data via API; implemented keccak256 password hashing for collaborator account security",
      "Built a comprehensive Certificate Management system supporting dynamic add/edit/delete of multi-type certificates (USDA Organic, CE Marking, Non-GMO, etc.) with image upload, PDF rendering, and full display across product detail and print views",
      "Developed a real-time notification system via Socket.io and a production area map using a custom-built Leaflet InteractiveMap component with coordinate validation and graceful fallback UI",
      "Delivered a complete Validator workflow — CRUD management, validator assignment per diary step, validation history tracking, and a dedicated confirmation flow with status-aware UI",
      "Implemented full i18n coverage across 3 languages (EN/VI/JP) for all 3 sites, and led a full platform rebrand from AGD/AUS to Tracelook across codebase, assets, and routing",
      "Resolved critical production issues including 413 payload errors via auto image compression (browser-image-compression), base64-to-URL conversion in CKEditor 5, API timeout tuning, and pagination/display bugs across multiple admin views",
    ],
  },
  {
    slug: "neopharma-qr",
    title: "Neopharma — QR Management Dashboard",
    year: "2025",
    category: "Professional Project",
    role: "Frontend Developer",
    client: "Vietnam Blockchain Corporation",
    urls: [],
    images: [
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1776235986/Screenshot_15-4-2026_135240_www.neopharmatechnologies.com_ommfi8.jpg",
    ],
    techs: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "TailwindCSS",
      "Radix UI",
      "React Hook Form",
      "Zod",
      "Axios",
      "WebSocket",
      "Vite",
    ],
    description:
      "Sole frontend engineer on a QR code generation and management platform for NEOVAULT® drug test kits — a healthcare-grade system with strict business rules around QR lifecycle, data integrity, and role-based access. Worked directly with one backend engineer to deliver the full product.",
    responsibilities: [
      "Owned end-to-end frontend delivery of a QR management system handling three distinct QR types (Kit, Batch, Box), each with its own generation form, validation logic, serial number strategy, and pre-submission preview",
      "Implemented a strict QR lifecycle UI — status flow from Generated through Pending Activation to Activated/Archived/Deactivated, with business-rule enforcement (e.g. blocking activation on expired QRs), reason-code selection on deactivation, and bulk confirmation dialogs",
      "Built a flexible print/download module supporting PNG/PDF output with size, resolution, and design template customization, file naming conventions, printer selection, and layout preview before output",
      "Delivered a data import pipeline with column-mapping UI, multi-layer validation (field-level, cross-field, uniqueness), per-record error reporting, and async processing for large datasets; plus multi-format export with filter criteria",
      "Engineered RBAC across all UI surfaces — permission-gated rendering, role-specific dashboard views, and manufacturer-scoped data access ensuring each user only sees their own organization's data",
      "Built user and role management modules with account creation (OTP email verification), status toggling, password reset, and full role CRUD",
      "Implemented a secure authentication flow: email 2FA with user self-enrollment, brute-force protection with account lockout, and a forgot password flow with 15-minute time-limited tokens",
      "Built an audit log viewer with filtering and CSV report export, integrated WebSocket real-time notifications, and delivered a responsive, skeleton-loading dashboard with interactive analytics charts",
    ],
  },
  {
    slug: "anivac",
    title: "Anivac — E-Commerce Website",
    year: "2023",
    category: "Freelance Project",
    role: "Frontend Developer",
    client: "CNC - Animal Health",
    urls: [
      { label: "Client page", href: "https://cnc-animalhealth.com/" },
      { label: "Admin page", href: "https://admin.cnc-animalhealth.com/" },
    ],
    images: [
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775637754/2a21e727-adf7-4fa0-9c9a-74db0e1b5cfd_vepqsy.jpg",
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775637754/3f72c3c0-0b41-415c-8a6f-94df186a9698_lyohg9.jpg",
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775637754/7c50963e-b025-4da8-a97a-d2d12f3edca9_vqipht.jpg",
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775637754/01205ef4-b3d0-4180-bb80-e1a573a36e06_gbgqbb.jpg",
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775637754/71adc783-a4a0-41b7-a835-69603763f1c8_rqo4ko.jpg",
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775637755/e051b1f4-92fe-417b-a7e6-3f554dad6319_csspzx.jpg",
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775637754/1323f5d1-2aec-4ec9-b418-31da02a599d8_xnvmmq.jpg",
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775637755/38198971-a4cb-4612-8199-7529290385c0_nr7dlb.jpg",
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775637817/156d3045-e254-4c6e-9594-4a92e2781ae1_pjsxsj.jpg",
    ],
    techs: [
      "React 18",
      "React Router v6",
      "TanStack Query",
      "React Hook Form",
      "Yup",
      "Axios",
      "i18next",
      "Supabase",
      "DaisyUI",
      "TailwindCSS",
      "Swiper",
      "React Quill",
      "SweetAlert2",
      "Firebase",
      "SASS",
      "Vite",
    ],
    description:
      "Built a full-featured e-commerce website for a veterinary pharmaceutical client, including product listings, multilingual support (i18next), a rich-text CMS, shopping flow, and real-time data via Supabase. Delivered both the customer-facing storefront and a separate admin panel.",
    responsibilities: [],
  },
  {
    slug: "kinh-ky",
    title: "Kinh Ky — Board Game Design Studio",
    year: "2025",
    category: "Freelance Project",
    role: "Frontend Developer",
    client: "Kinh Ky",
    urls: [
      {
        label: "Live site",
        href: "https://kinhky-boardgamedesign.vercel.app/",
      },
    ],
    images: [
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775638905/e71addd2-8fa6-4463-b288-3cb26909bebf_uqd4n2.jpg",
    ],
    techs: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "TailwindCSS v4",
      "GSAP",
      "Radix UI",
      "Embla Carousel",
      "Lucide React",
    ],
    description:
      "Built a marketing website for a board game design studio, featuring smooth scroll animations powered by GSAP, an interactive product carousel with Embla, and a fully responsive layout using Next.js 15 and TailwindCSS v4.",
    responsibilities: [],
  },
  // {
  //   slug: "bangkhuang",
  //   title: "Bangkhuang",
  //   year: "2026",
  //   category: "Personal Project",
  //   role: "Frontend Developer",
  //   client: "",
  //   urls: [],
  //   images: [],
  //   techs: [],
  //   description: "",
  //   responsibilities: [],
  // },
  {
    slug: "john-doe-clone",
    title: "John Doe — HTML/CSS Practice Clone",
    year: "2023",
    category: "Personal Project",
    role: "Frontend Developer",
    client: "",
    urls: [{ label: "Live demo", href: "https://demo-w3johndoe.netlify.app/" }],
    images: [
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775635754/ef25d123-6034-4363-8553-b3015452ccf3_nstjks.jpg",
    ],
    techs: ["HTML", "CSS"],
    description:
      "A practice clone of a personal profile layout, built to learn HTML document structure and core CSS concepts including box model, flexbox, and basic responsive design.",
    responsibilities: [],
  },
  {
    slug: "laslesvpn-clone",
    title: "LaslesVPN — Landing Page Clone",
    year: "2023",
    category: "Personal Project",
    role: "Frontend Developer",
    client: "",
    urls: [{ label: "Live demo", href: "https://demo-laslesvpn.netlify.app/" }],
    images: [
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775635888/64b4b094-81b4-4db2-b74e-6a587678c385_wyzttj.jpg",
    ],
    techs: ["HTML", "CSS", "Parcel"],
    description:
      "A clone of the LaslesVPN landing page built to practice translating a Figma design into code, focusing on CSS layout techniques, component breakdown, and bundling with Parcel.",
    responsibilities: [],
  },
  {
    slug: "floko-clone",
    title: "Floko — Landing Page Clone",
    year: "2023",
    category: "Personal Project",
    role: "Frontend Developer",
    client: "",
    urls: [{ label: "Live demo", href: "https://phloko.netlify.app/" }],
    images: [
      "https://res.cloudinary.com/derrbbbyc/image/upload/v1775636245/9a3fb0cb-42ed-4810-972b-27dac8aa2db7_aoeyyp.jpg",
    ],
    techs: ["HTML", "CSS", "Parcel"],
    description:
      "A clone of the Floko landing page, built to reinforce responsive layout skills and practice structuring multi-section UIs with reusable CSS patterns and Parcel bundling.",
    responsibilities: [],
  },
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Languages",
    technologies: ["JavaScript", "TypeScript", "HTML5", "CSS3", "C"],
  },
  {
    category: "Frontend",
    technologies: ["React", "Next.js", "React Native", "Expo"],
  },
  {
    category: "State Management",
    technologies: ["Redux Toolkit", "Redux Saga", "Redux Persist", "Zustand"],
  },
  {
    category: "Styling",
    technologies: [
      "TailwindCSS",
      "Sass/SCSS",
      "styled-components",
      "Emotion",
      "CSS Modules",
    ],
  },
  {
    category: "UI Libraries",
    technologies: [
      "Material UI (MUI)",
      "Ant Design",
      "Radix UI",
      "shadcn/ui",
      "DaisyUI",
      "Bootstrap",
    ],
  },
  { category: "Animation", technologies: ["GSAP", "Framer Motion", "Lottie"] },
  {
    category: "Forms & Validation",
    technologies: ["React Hook Form", "Formik", "Yup", "Zod"],
  },
  {
    category: "Data Fetching",
    technologies: ["Axios", "TanStack Query (React Query)"],
  },
  {
    category: "Charts",
    technologies: ["ApexCharts", "Recharts", "Chart.js", "Highcharts"],
  },
  {
    category: "Maps",
    technologies: ["Leaflet", "Mapbox GL", "Google Maps API"],
  },
  {
    category: "Web3 & Blockchain",
    technologies: ["ethers.js", "web3.js", "ethereumjs-tx", "crypto-js"],
  },
  {
    category: "Real-time",
    technologies: ["Socket.io", "WebSocket", "Redis", "RabbitMQ"],
  },
  { category: "Auth", technologies: ["JWT", "Clerk", "bcrypt"] },
  { category: "i18n", technologies: ["i18next", "react-i18next"] },
  { category: "Rich Text", technologies: ["CKEditor 5", "React Quill"] },
  { category: "3D", technologies: ["Three.js", "React Three Fiber"] },
  { category: "Backend", technologies: ["Node.js", "Express.js", "NestJS"] },
  {
    category: "Databases",
    technologies: [
      "MongoDB",
      "PostgreSQL",
      "Firebase",
      "Supabase",
      "Redis",
      "Prisma",
      "Mongoose",
    ],
  },
  {
    category: "Cloud & DevOps",
    technologies: [
      "Firebase",
      "Vercel",
      "Cloudinary",
      "Google Cloud",
      "GitLab CI/CD",
    ],
  },
  {
    category: "Build Tools",
    technologies: ["Vite", "Webpack", "Babel", "esbuild"],
  },
  {
    category: "Testing",
    technologies: ["Jest", "Playwright", "React Testing Library"],
  },
  {
    category: "Tools",
    technologies: ["Git", "Figma", "ESLint", "Prettier", "Postman"],
  },
  {
    category: "Soft Skills",
    technologies: ["Problem Solving", "Debugging", "Self-learning", "Teamwork"],
  },
];

export const PICSUM_BASE = "https://picsum.photos/seed";
export const picsumUrl = (seed: number | string, w: number, h: number) =>
  `${PICSUM_BASE}/${seed}/${w}/${h}`;

export const archiveItems = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: `${String(i + 1).padStart(2, "0")}`,
  imageId: (i + 1) * 7 + 10,
}));
