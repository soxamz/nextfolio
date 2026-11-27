import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { fetchGitHubProjects } from "../lib/github";
import { emailLink, featuredProjects } from "../lib/config";
import {
  FadeIn,
  FadeInUp,
  StaggerChildren,
  StaggerItem,
} from "../components/animated";

export const metadata: Metadata = {
  title: "Projects",
  description: "Nextfolio Projects",
};

export default async function Projects() {
  const openSourceProjects = await fetchGitHubProjects();

  return (
    <main className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Header */}
      <FadeIn>
        <header className="mb-24 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <h1 className="font-headline font-black text-6xl md:text-8xl lg:text-[9rem] tracking-tighter leading-none mb-6">
              PROJ<span className="text-primary">ECTS</span>
            </h1>
            <p className="text-on-surface-variant max-w-xl text-lg leading-relaxed">
              A curated selection of digital architectures built with surgical
              precision. Focused on performance, developer experience, and the
              &quot;Acid Monolith&quot; aesthetic.
            </p>
          </div>
          <div className="md:col-span-4 flex justify-end">
            <div className="flex items-center gap-4 font-mono-tight text-xs tracking-widest uppercase text-zinc-600">
              <span className="text-primary">01</span>
              <div className="w-12 h-px bg-outline-variant/30" />
              <span>INDEXED REPOSITORY</span>
            </div>
          </div>
        </header>
      </FadeIn>

      {/* Featured Projects — staggered 2-col grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {featuredProjects.map((project, i) => (
          <FadeInUp
            key={project.title}
            delay={i * 0.1}
            className={i % 2 === 1 ? "md:mt-24" : ""}
          >
            <article className="group relative flex flex-col">
              {project.image && (
                <div className="overflow-hidden bg-surface-lowest relative aspect-[16/10]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-lowest/80 to-transparent opacity-60" />
                </div>
              )}
              <div className="mt-8">
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tags.map((tag) => (
                    <div
                      key={tag}
                      className="bg-surface-highest px-3 py-1 flex items-center gap-2"
                    >
                      <span className="w-[2px] h-[2px] bg-primary inline-block" />
                      <span className="font-mono-tight text-[10px] uppercase tracking-wider text-on-surface-variant">
                        {tag}
                      </span>
                    </div>
                  ))}
                </div>
                <h2 className="font-headline font-bold text-4xl mb-4 group-hover:text-primary transition-colors">
                  {project.title}
                </h2>
                <p className="text-on-surface-variant text-sm leading-relaxed max-w-md mb-8">
                  {project.description}
                </p>
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono-tight text-xs tracking-widest text-primary uppercase border-b border-transparent hover:border-primary transition-all pb-1"
                >
                  {project.cta} ↗
                </Link>
              </div>
            </article>
          </FadeInUp>
        ))}
      </section>

      {/* Open Source Index */}
      {openSourceProjects.length > 0 && (
        <section className="mt-32">
          <div className="flex justify-between items-end mb-12 border-b border-outline-variant/10 pb-4">
            <h2 className="font-headline font-black text-3xl uppercase tracking-tighter">
              Open Source
            </h2>
            <span className="font-mono-tight text-xs text-zinc-600 uppercase tracking-widest">
              Indexed Repository
            </span>
          </div>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/10">
            {openSourceProjects.map((project) => (
              <StaggerItem key={`${project.title}-${project.url}`}>
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface-container p-8 group hover:bg-surface-high transition-colors block"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-headline font-bold text-xl uppercase group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tight text-zinc-500 text-xs">
                        {project.year}
                      </span>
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
                </Link>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </section>
      )}

      {emailLink && (
        <FadeInUp>
          <div className="mt-32 pt-12 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="font-headline font-black text-3xl tracking-tighter max-w-sm uppercase">
              Ready to build the <span className="text-primary">future</span>?
            </div>
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <p className="font-mono-tight text-zinc-500 text-xs uppercase tracking-widest">
                Available for new collaborations
              </p>
              <Link
                href={emailLink}
                className="bg-primary text-primary-foreground px-8 py-4 font-headline font-bold text-sm tracking-widest uppercase hover:bg-acid-dim transition-all text-center"
              >
                GET IN TOUCH
              </Link>
            </div>
          </div>
        </FadeInUp>
      )}
    </main>
  );
}
