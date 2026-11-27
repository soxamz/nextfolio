import { MetadataRoute } from "next";
import { getBlogPosts } from "./lib/posts";
import { freelanceEnabled, metaData } from "./lib/config";

const BaseUrl = metaData.baseUrl.endsWith("/")
  ? metaData.baseUrl
  : `${metaData.baseUrl}/`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let blogs = getBlogPosts().map((post) => ({
    url: `${BaseUrl}blogs/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const pagePaths = ["", "blogs", "projects"];
  if (freelanceEnabled) pagePaths.push("freelance");
  const routes = pagePaths.map((route) => ({ url: `${BaseUrl}${route}` }));

  return [...routes, ...blogs];
}
