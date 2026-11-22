import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { getArticles } from "@/lib/sanity";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base: MetadataRoute.Sitemap = ["", "/about", "/services", "/blog", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
  }));

  const serviceUrls: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  let articleUrls: MetadataRoute.Sitemap = [];
  try {
    const articles = await getArticles();
    articleUrls = articles
      .filter((a) => a.slug?.current)
      .map((a) => ({
        url: `${site.url}/blog/${a.slug.current}`,
        lastModified: a.publishedAt ? new Date(a.publishedAt) : new Date(),
      }));
  } catch (err) {
    console.error("Error generating article URLs for sitemap:", err);
  }

  return [...base, ...serviceUrls, ...articleUrls];
}
