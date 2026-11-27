import Image from "next/image";
import { experience, featuredProjects, hero, socialLinks } from "./lib/config";
import Link from "next/link";
import { fetchGitHubProjects } from "./lib/github";
import {
  FadeIn,
  FadeInUp,
  SlideInLeft,
  StaggerChildren,
  StaggerItem,
  TextReveal,
} from "./components/animated";
import { Icons } from "@/components/ui/icons";

export default async function Page() {
  const projects = await fetchGitHubProjects(4);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-204.75 flex flex-col justify-center py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-outline-variant/10 overflow-hidden">
        {hero.image && (
          <div className="absolute top-0 right-0 h-full w-full md:w-1/2 z-0 opacity-40 pointer-events-none">
            <Image
              src={hero.image}
              alt="Profile background"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover grayscale mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-linear-to-l from-transparent to-background" />
          </div>
        )}

        <div className="max-w-6xl w-full mx-auto relative z-10">
          {hero.availability && (
            <div className="flex items-center gap-4 mb-6">
              <FadeIn delay={0.8}>
                <span className="font-mono-tight text-primary text-sm">
                  {hero.availability}
                </span>
              </FadeIn>
            </div>
          )}
          <TextReveal delay={0.3}>
            <h1 className="font-headline font-black text-6xl md:text-[8rem] leading-[0.9] mb-8 uppercase tracking-tighter">
              {hero.headline} <br />
              <span className="text-primary">{hero.accent}</span>
            </h1>
          </TextReveal>
          <FadeIn delay={0.6}>
            <p className="font-headline text-2xl md:text-4xl text-on-surface-variant max-w-3xl mb-12 lowercase">
              {hero.description}
            </p>
          </FadeIn>
          <FadeIn delay={0.8} className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="bg-primary text-primary-foreground px-10 py-4 font-headline font-bold text-lg hover:bg-acid-dim transition-all"
            >
              VIEW PROJECTS
            </Link>
            <Link
              href="/blogs"
              className="border border-outline-variant/30 text-white px-10 py-4 font-headline font-bold text-lg hover:bg-surface-high transition-all"
            >
              VIEW BLOGS
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Experience Section */}
      {experience.length > 0 && (
        <section className="py-24 px-6 md:px-12 bg-surface-lowest" id="work">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <SlideInLeft>
                <h2 className="font-headline font-black text-4xl uppercase sticky top-32">
                  Experience
                </h2>
              </SlideInLeft>
            </div>
            <div className="md:col-span-8 flex flex-col gap-20">
              {experience.map((entry, index) => (
                <FadeInUp key={entry.organization} delay={index * 0.15}>
                  <div className="group relative">
                    <div className="flex flex-wrap gap-2 justify-between items-start mb-4">
                      <div>
                        <h3 className="font-headline font-bold text-3xl uppercase">
                          {entry.url ?
                            <a
                              href={entry.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-primary transition-colors"
                            >
                              {entry.organization}
                            </a>
                          : entry.organization}
                        </h3>
                        <p className="font-mono-tight text-primary text-xs mt-1">
                          {entry.role}
                        </p>
                      </div>
                      <span className="font-mono-tight text-zinc-500">
                        {entry.period}
                      </span>
                    </div>
                    <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl">
                      {entry.description}
                    </p>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      <section className="py-24 px-6 md:px-12 bg-surface" id="projects">
        <div className="max-w-6xl mx-auto">
          <FadeInUp>
            <div className="flex flex-wrap gap-2 justify-between items-end mb-16">
              <h2 className="font-headline font-black text-4xl uppercase">
                Featured
                <br />
                Projects
              </h2>
              <span className="font-mono-tight text-zinc-600">
                Selected Works
              </span>
            </div>
          </FadeInUp>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-px">
            {featuredProjects.map((project) => (
              <StaggerItem key={project.title}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full outline-hidden ring-primary focus-visible:ring-2"
                >
                  <div className="bg-surface-container p-8 md:p-12 h-full group hover:bg-surface-high transition-colors flex flex-col">
                    {project.image && (
                      <div className="aspect-video mb-8 overflow-hidden bg-surface-lowest shrink-0">
                        <Image
                          src={project.image}
                          alt={`${project.title} project`}
                          width={640}
                          height={360}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                        />
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-headline font-bold text-3xl uppercase">
                        {project.title}
                      </h3>
                      <span className="text-primary hover:scale-110 transition-transform text-xl block">
                        ↗
                      </span>
                    </div>
                    <p className="text-on-surface-variant mb-8 line-clamp-2 grow">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="bg-surface-highest px-3 py-1 flex items-center gap-2 font-mono-tight text-[10px] text-on-surface-variant uppercase"
                        >
                          <span className="w-1 h-1 bg-primary" /> {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerChildren>

          {/* GitHub Projects */}
          {projects.length > 0 && (
            <StaggerChildren className="mt-px grid grid-cols-1 md:grid-cols-2 gap-px">
              {projects.map((project) => (
                <StaggerItem key={project.title}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-surface-container p-8 group hover:bg-surface-high transition-colors block"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-headline font-bold text-xl uppercase">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-3">
                        {project.stars !== undefined && project.stars > 0 && (
                          <span className="font-mono-tight text-primary text-xs">
                            ★ {project.stars}
                          </span>
                        )}
                        <span className="text-primary text-sm">↗</span>
                      </div>
                    </div>
                    <p className="text-on-surface-variant text-sm line-clamp-2">
                      {project.description}
                    </p>
                  </a>
                </StaggerItem>
              ))}
            </StaggerChildren>
          )}
        </div>
      </section>

      {/* Open Source & Tech Stack */}
      <section className="py-24 px-6 md:px-12 bg-surface-lowest" id="skills">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
          {/* Open Source */}
          <FadeInUp>
            <div>
              <h2 className="font-headline font-black text-4xl uppercase mb-12">
                Open Source
              </h2>
              <ul className="space-y-8">
                <li className="flex gap-6 group">
                  <span className="font-headline font-bold text-primary text-2xl">
                    01
                  </span>
                  <div>
                    <h4 className="font-headline font-bold text-xl uppercase mb-1">
                      UI Components
                    </h4>
                    <p className="text-zinc-500">
                      Contributing reusable components and UI improvements to
                      open-source design systems and dev tools.
                    </p>
                  </div>
                </li>
                <li className="flex gap-6 group">
                  <span className="font-headline font-bold text-primary text-2xl">
                    02
                  </span>
                  <div>
                    <h4 className="font-headline font-bold text-xl uppercase mb-1">
                      Bug Fixes & Patches
                    </h4>
                    <p className="text-zinc-500">
                      Fixing bugs, shipping enhancements, and submitting patches
                      for popular libraries.
                    </p>
                  </div>
                </li>
              </ul>
              {socialLinks.github && (
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-12 flex items-center gap-4 text-primary font-mono-tight hover:gap-6 transition-all group"
                >
                  EXPLORE GITHUB <span>→</span>
                </a>
              )}
            </div>
          </FadeInUp>

          {/* Tech Stack */}
          <FadeInUp delay={0.15}>
            <div>
              <h2 className="font-headline font-black text-4xl uppercase mb-12">
                Tech Stack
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
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
