import Link from "next/link";
import { formatDate, getBlogPosts } from "@/app/lib/posts";
import {
  FadeIn,
  FadeInUp,
  StaggerChildren,
  StaggerItem,
} from "@/app/components/animated";

export const metadata = {
  title: "Blog",
  description: "Nextfolio Blog",
};

function archiveDate(dateStr: string) {
  const d = new Date(dateStr);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}

export default function BlogPosts() {
  const allBlogs = getBlogPosts().sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime(),
  );

  const featuredPost = allBlogs[0];
  const archivePosts = allBlogs.length > 1 ? allBlogs.slice(1) : allBlogs;

  return (
    <main className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Editorial Header */}
      <FadeIn>
        <header className="mb-32 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8">
            <h1 className="font-headline font-black text-6xl md:text-8xl leading-none uppercase tracking-tighter mb-8">
              The <span className="text-primary">Technical</span>
              <br />
              Editorial
            </h1>
            <p className="text-on-surface-variant text-xl max-w-xl leading-relaxed">
              A deep dive into the intersection of performance architecture and
              aesthetic code structures. Curated thoughts for the modern systems
              architect.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col justify-end items-end space-y-4">
            <span className="bg-surface-highest px-3 py-1 flex items-center gap-2 font-mono-tight text-[10px] text-on-surface-variant">
              <span className="w-1 h-1 bg-primary" /> UPTIME: 99.9%
            </span>
            <span className="bg-surface-highest px-3 py-1 flex items-center gap-2 font-mono-tight text-[10px] text-on-surface-variant">
              <span className="w-1 h-1 bg-primary" /> STATUS: BROADCASTING
            </span>
          </div>
        </header>
      </FadeIn>

      {/* Featured Post — Bento Style */}
      {featuredPost && (
        <FadeInUp>
          <section className="grid grid-cols-1 md:grid-cols-3 mb-32">
            <Link
              href={`/blogs/${featuredPost.slug}`}
              className="md:col-span-2 bg-surface-low p-12 flex flex-col justify-between min-h-[400px] hover:bg-surface-container transition-colors group"
            >
              <div>
                <div className="flex gap-4 mb-8">
                  <span className="font-mono-tight text-xs tracking-[0.2rem] text-primary uppercase">
                    FEATURED_01
                  </span>
                  <span className="font-mono-tight text-xs tracking-[0.2rem] text-zinc-500 uppercase">
                    {formatDate(
                      featuredPost.metadata.publishedAt,
                      false,
                    ).toUpperCase()}
                  </span>
                </div>
                <h2 className="font-headline font-bold text-3xl md:text-5xl uppercase tracking-tight mb-6 group-hover:text-primary transition-colors">
                  {featuredPost.metadata.title}
                </h2>
                {featuredPost.metadata.summary && (
                  <p className="text-on-surface-variant max-w-lg mb-8 leading-relaxed">
                    {featuredPost.metadata.summary}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-6">
                <span className="bg-primary text-primary-foreground px-8 py-3 font-headline font-bold text-sm tracking-widest uppercase group-hover:bg-acid-dim transition-all">
                  READ ARTICLE
                </span>
              </div>
            </Link>
            <div className="bg-surface-highest relative overflow-hidden min-h-[240px] md:min-h-0 flex flex-col justify-end p-8">
              <span className="bg-surface-container px-3 py-1 flex items-center gap-2 font-mono-tight text-[10px] text-on-surface-variant mb-4 w-fit">
                <span className="w-1 h-1 bg-primary" /> TECHNICAL WRITING
              </span>
              <p className="font-headline font-bold text-xl uppercase tracking-widest">
                Thoughts on code, systems & the web.
              </p>
            </div>
          </section>
        </FadeInUp>
      )}

      {/* Archive List */}
      <div className="flex flex-col">
        <div className="grid grid-cols-12 mb-12 border-b border-outline-variant/20 pb-4">
          <div className="col-span-12 font-mono-tight text-xs tracking-[0.3rem] text-zinc-500 uppercase">
            ARCHIVE_LOG
          </div>
        </div>
        <StaggerChildren className="flex flex-col">
          {archivePosts.map((post) => (
            <StaggerItem key={post.slug}>
              <Link
                href={`/blogs/${post.slug}`}
                className="grid grid-cols-1 md:grid-cols-12 py-12 border-b border-outline-variant/10 group cursor-pointer hover:bg-surface-low transition-colors px-4 -mx-4"
              >
                <div className="col-span-12 md:col-span-2 mb-4 md:mb-0">
                  <span className="font-mono-tight text-xs text-zinc-500 tabular-nums">
                    {archiveDate(post.metadata.publishedAt)}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-7 pr-8">
                  <h3 className="font-headline font-bold text-2xl md:text-3xl uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
                    {post.metadata.title}
                  </h3>
                  {post.metadata.summary && (
                    <p className="text-sm text-on-surface-variant leading-relaxed max-w-xl">
                      {post.metadata.summary}
                    </p>
                  )}
                </div>
                <div className="col-span-12 md:col-span-3 flex flex-col md:items-end justify-between pt-6 md:pt-0">
                  {post.metadata.tags && post.metadata.tags.length > 0 && (
                    <div className="flex gap-2 flex-wrap justify-end">
                      {post.metadata.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="bg-surface-highest px-3 py-1 flex items-center gap-2 font-mono-tight text-[10px] text-on-surface-variant"
                        >
                          <span className="w-1 h-1 bg-primary" />{" "}
                          {tag.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-zinc-500 font-mono-tight text-xs tracking-widest uppercase mt-4">
                    <span>→</span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </main>
  );
}
