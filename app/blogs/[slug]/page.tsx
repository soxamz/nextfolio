import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomMDX } from "@/app/components/mdx";
import { formatDate, getBlogPosts } from "@/app/lib/posts";
import { metaData } from "@/app/lib/config";

export const dynamicParams = false;

export async function generateStaticParams() {
  let posts = getBlogPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  let post = getBlogPosts().find((post) => post.slug === slug);
  if (!post) {
    return;
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;
  let ogImage =
    image || `${metaData.baseUrl}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${metaData.baseUrl}/blogs/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post = getBlogPosts().find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <section className="pt-32 pb-24 px-6 md:px-12 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.metadata.title,
              datePublished: post.metadata.publishedAt,
              dateModified: post.metadata.publishedAt,
              description: post.metadata.summary,
              image: new URL(
                post.metadata.image ?? `/og?title=${encodeURIComponent(post.metadata.title)}`,
                metaData.baseUrl,
              ).href,
              url: `${metaData.baseUrl}/blogs/${post.slug}`,
              author: {
                "@type": "Person",
                name: metaData.name,
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <h1 className="title mb-3 font-headline font-bold text-3xl uppercase">
          {post.metadata.title}
        </h1>
        <div className="flex justify-between items-center mt-2 mb-4 text-medium">
          <p className="font-mono-tight text-sm text-zinc-500">
            {formatDate(post.metadata.publishedAt)}
          </p>
        </div>
        {post.metadata.tags && post.metadata.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {post.metadata.tags.map((tag) => (
              <span
                key={tag}
                className="bg-surface-highest px-3 py-1 flex items-center gap-2 font-mono-tight text-[10px] text-on-surface-variant"
              >
                <span className="w-1 h-1 bg-primary" /> {tag}
              </span>
            ))}
          </div>
        )}
        <article className="prose prose-quoteless prose-invert max-w-none">
          <CustomMDX source={post.content} />
        </article>
      </div>
    </section>
  );
}
