import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FadeIn,
  FadeInUp,
  StaggerChildren,
  StaggerItem,
  TextReveal,
} from "../components/animated";
import { emailLink, freelanceEnabled, metaData } from "../lib/config";
import { FreelanceApplicationForm } from "./freelance-application-form";
import { Icons } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Freelance Website Developer",
  description: `Hire ${metaData.name} for landing pages, portfolios, dashboards, and website redesigns.`,
};

const services = [
  {
    title: "Launch websites",
    description:
      "Sharp, responsive websites for founders, creators, communities, and small teams who need a polished web presence fast.",
  },
  {
    title: "Product interfaces",
    description:
      "Frontend builds for SaaS flows, dashboards, admin panels, and app surfaces with clean UX and production-ready implementation.",
  },
  {
    title: "Redesigns",
    description:
      "Visual and technical upgrades for slow, dated, or confusing websites without losing the core of what already works.",
  },
  {
    title: "Performance fixes",
    description:
      "Focused improvements for speed, responsiveness, SEO foundations, accessibility, and frontend code quality.",
  },
];

const process = [
  "Apply with the project context, timeline, and budget range.",
  "I review the fit and reply with next questions or a clear scope.",
  "We lock the deliverables, milestones, and communication rhythm.",
  "I build, share progress, iterate, and hand over the finished site.",
];

export default function FreelancePage() {
  if (!freelanceEnabled || !emailLink) notFound();

  return (
    <main>
      <section className="relative overflow-hidden border-b border-outline-variant/10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-y-0 right-0 w-full md:w-1/2 bg-surface-lowest pointer-events-none" />
        <div className="absolute top-0 right-0 h-full w-full md:w-1/2 pointer-events-none opacity-70">
          <div className="h-full w-full bg-[linear-gradient(90deg,var(--background)_0%,transparent_60%),repeating-linear-gradient(135deg,rgba(186,246,0,0.16)_0px,rgba(186,246,0,0.16)_1px,transparent_1px,transparent_18px)]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <FadeIn>
              <span className="font-mono-tight text-primary text-sm">
                Freelance website development
              </span>
            </FadeIn>
            <TextReveal delay={0.15}>
              <h1 className="mt-6 font-headline font-black text-6xl md:text-8xl lg:text-[9rem] leading-none uppercase tracking-tighter">
                Hire me to
                <br />
                <span className="text-primary">build web</span>
              </h1>
            </TextReveal>
            <FadeIn delay={0.35}>
              <p className="mt-8 text-on-surface-variant text-lg md:text-xl leading-relaxed max-w-2xl">
                I build modern websites and web interfaces that feel
                intentional, load fast, and make it easy for people to trust
                what you are offering.
              </p>
            </FadeIn>
            <FadeIn delay={0.5} className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#apply"
                className="bg-primary text-primary-foreground px-10 py-4 font-headline font-bold text-lg hover:bg-acid-dim transition-all"
              >
                APPLY TO HIRE
              </Link>
              <Link
                href="/projects"
                className="border border-outline-variant/30 px-10 py-4 font-headline font-bold text-lg hover:bg-surface-high transition-all"
              >
                VIEW WORK
              </Link>
            </FadeIn>
          </div>

          <FadeIn delay={0.45} className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-px bg-outline-variant/10">
              {[
                ["Focus", "Frontend"],
                ["Stack", "Next.js"],
                ["Fit", "Websites"],
                ["Status", "Available"],
              ].map(([label, value]) => (
                <div key={label} className="bg-surface-container p-5">
                  <p className="font-mono-tight text-[10px] text-zinc-500 mb-3">
                    {label}
                  </p>
                  <p className="font-headline font-bold text-xl uppercase">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-surface-lowest">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <FadeInUp>
              <h2 className="font-headline font-black text-4xl uppercase sticky top-32">
                What I build
              </h2>
            </FadeInUp>
          </div>
          <div className="md:col-span-8">
            <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-outline-variant/10">
              {services.map((service, index) => (
                <StaggerItem key={service.title}>
                  <article className="bg-surface-container p-8 min-h-64 hover:bg-surface-high transition-colors">
                    <span className="font-headline font-bold text-primary text-2xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-8 font-headline font-bold text-2xl uppercase">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-on-surface-variant text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-surface">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <FadeInUp>
            <div>
              <h2 className="font-headline font-black text-4xl uppercase mb-12">
                How it works
              </h2>
              <ol className="space-y-8">
                {process.map((step, index) => (
                  <li key={step} className="flex gap-6">
                    <span className="font-headline font-bold text-primary text-2xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-on-surface-variant text-lg leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.15}>
            <div>
              <h2 className="font-headline font-black text-4xl uppercase mb-12">
                Stack signals
              </h2>
              <StaggerChildren className="grid grid-cols-2 gap-px bg-outline-variant/10">
                {[
                  {
                    icon: Icons.Nextjs,
                    name: "Next.js",
                    link: "https://nextjs.org",
                  },
                  {
                    icon: Icons.React,
                    name: "React",
                    link: "https://react.dev",
                  },
                  {
                    icon: Icons.Tailwindcss,
                    name: "TailwindCSS",
                    link: "https://tailwindcss.com",
                  },
                  {
                    icon: Icons.Shadcn,
                    name: "shadcn/ui",
                    link: "https://ui.shadcn.com",
                  },
                  {
                    icon: Icons.Supabase,
                    name: "Supabase",
                    link: "https://supabase.com",
                  },
                  {
                    icon: Icons.Typescript,
                    name: "TypeScript",
                    link: "https://www.typescriptlang.org",
                  },
                  {
                    icon: Icons.Clerk,
                    name: "Clerk",
                    link: "https://clerk.com",
                  },
                  { icon: Icons.Bun, name: "Bun", link: "https://bun.sh" },
                  {
                    icon: Icons.Zustand,
                    name: "Zustand",
                    link: "https://zustand-demo.pmnd.rs",
                  },
                  {
                    icon: Icons.Github,
                    name: "GitHub",
                    link: "https://github.com",
                  },
                  {
                    icon: Icons.Vercel,
                    name: "Vercel",
                    link: "https://vercel.com",
                  },
                  {
                    icon: Icons.Sentry,
                    name: "Sentry",
                    link: "https://sentry.io",
                  },
                ].map((tool) => (
                  <StaggerItem key={tool.name}>
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-surface-container group p-4 font-mono-tight text-sm flex items-center gap-3"
                    >
                      <span className="text-primary">
                        <tool.icon className="size-5" />
                      </span>{" "}
                      <span className="group-hover:text-primary transition-all duration-300">
                        {tool.name}
                      </span>
                    </a>
                  </StaggerItem>
                ))}
              </StaggerChildren>
              <p className="mt-8 text-on-surface-variant leading-relaxed">
                The exact tools depend on the project, but the goal stays the
                same: a clean site that is easy to ship, maintain, and improve.
              </p>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section
        id="apply"
        className="py-24 px-6 md:px-12 bg-surface-lowest scroll-mt-28"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <FadeInUp className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <span className="font-mono-tight text-primary text-sm">
                Application
              </span>
              <h2 className="mt-4 font-headline font-black text-5xl md:text-7xl uppercase tracking-tighter leading-none">
                Tell me what
                <br />
                you need
              </h2>
              <p className="mt-8 text-on-surface-variant text-lg leading-relaxed max-w-md">
                Share enough context to judge scope, fit, and timeline. I will
                reply with the next step or a short reason if it is not a fit.
              </p>
              <Link
                href={emailLink}
                className="mt-10 inline-flex items-center gap-3 font-mono-tight text-primary hover:gap-5 transition-all"
              >
                EMAIL DIRECTLY <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.1} className="lg:col-span-7">
            <FreelanceApplicationForm emailLink={emailLink} />
          </FadeInUp>
        </div>
      </section>
    </main>
  );
}
