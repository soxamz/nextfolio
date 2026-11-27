export const metaData = {
  baseUrl: new URL(process.env.SITE_URL || "https://soxamz.me").origin,
  title: "soxamz",
  name: "Sohom Mondal",
  ogImage: "/opengraph-image.png",
  description:
    "Web developer. Design whiz. Self-taught techie with an eye for aesthetics and a mind wired for impact.",
};

export const socialLinks = {
  twitter: "https://x.com/soxamz",
  github: "https://github.com/soxamz",
  instagram: "https://www.instagram.com/soxamz",
  linkedin: "https://www.linkedin.com/in/soxamz",
  email: "mailto:soxamz@soxamz.me",
};

export const githubUsername = process.env.PORTFOLIO_GITHUB_USERNAME ?? "soxamz";
export const emailLink = socialLinks.email || undefined;

export const features = {
  freelance: true,
  vercelAnalytics: true,
  vercelSpeedInsights: true,
};

export const freelanceEnabled = features.freelance && Boolean(emailLink);

export const hero = {
  headline: "Web",
  accent: "Architect",
  description: "I build websites that don't just work — they vibe.",
  availability: "Available for work",
  image: "https://avatars.githubusercontent.com/u/93909798?v=4",
};

type Experience = {
  organization: string;
  role: string;
  period: string;
  description: string;
  url?: string;
};

export const experience: Experience[] = [
  {
    organization: "Medos",
    role: "SDE Intern",
    period: "2025 — PRES",
    url: "https://medos.one",
    description:
      "Helping bring a full-fledged website builder to life. Shipping features, squashing bugs, and refining the main site — focused on making products clean, functional, and enjoyable.",
  },
  {
    organization: "Konnexions",
    role: "Member",
    period: "2024 — PRES",
    url: "https://www.konnexions.dev",
    description:
      "Contributing to CampusFeed, shaping features for faster campus updates. Managed KodesSphere v2.0, supporting the tech side of the event to spotlight the community's best builds.",
  },
];

type FeaturedProject = {
  title: string;
  description: string;
  image?: string;
  tags: string[];
  cta: string;
  url: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Panery",
    description:
      "A multi-tenant SaaS platform that gives local delivery businesses a fully operational order management system — with an admin panel to manage locations, vendors, products, and delivery slots; an agent panel where customer care staff manually book orders on behalf of customers through a guided 7-step wizard; and a vendor panel where local sellers manage their stock and receive incoming orders in real time, all built on Next.js, Supabase, and Clerk with role-based access and location-aware product availability.",
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "TailwindCSS",
      "shadcn/ui",
      "Zustand",
      "Vercel",
      "Zod",
      "recharts",
      "motion",
    ],
    cta: "DIVE IN",
    url: "https://panery.vercel.app",
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    title: "Elixir",
    description:
      "A web-based AI image transformation studio designed to handle common photo editing tasks without needing prior design skills. It brings five AI tools together in one place—Image Restore to clean up noise and imperfections on damaged or low-quality photos, Generative Fill to expand images past their original borders via outpainting, Object Remove to erase unwanted items cleanly, Object Recolor to shift the colour of specific objects, and Background Remove to strip backgrounds in a single click. Using it is straightforward: you drag and drop an image in any major format into the studio, pick a transformation, and download or share the processed result within seconds. You can Start for free with free credits and no credit card needed upfront, with the option to upgrade later.",
    tags: ["Next.js", "TypeScript", "Clerk", "TailwindCSS", "Cloudinary"],
    cta: "DIVE IN",
    url: "https://intoelixir.vercel.app",
    image:
      "https://images.unsplash.com/photo-1533158307587-828f0a76ef46?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];
