import { subServices } from "@/data/subservices";
import { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/blog";
import { caseStudyEntries, divisions, divisionIsLive, industries } from "@/data/framework";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://jayant-systems.online";
  const routes = [
    "", "/about", "/services", "/portfolio", "/process", "/pricing", "/contact", "/faq",
    "/industries", "/resources/website-buyer-guide", "/resources/case-studies",
    "/resources/downloads", "/resources/technologies-we-use",
    "/company/careers", "/company/founder", "/company/partners", "/company/testimonials",
    "/company/why-choose-us", "/contact/book-a-consultation", "/contact/request-a-quote",
    "/pricing/enterprise-plans", "/pricing/maintenance-plans", "/support",
    "/support/report-a-bug", "/support/service-status", "/privacy", "/terms", "/reflow", "/reflow/privacy", "/reflow/terms",
    "/refund-policy", "/pricing-policy", "/cookies", "/disclaimer",
    ...caseStudyEntries.map(({ id }) => `/work/${id}`),
    ...divisions.filter(divisionIsLive).map(({ slug }) => `/services/${slug}`),
    ...industries.map(({ slug }) => `/industries/${slug}`),
    ...subServices.map(({ slug }) => `/services/${slug}`),
  ];
  const posts = getBlogPosts();
  if (posts.length >= 3) routes.push("/blog");

  // Only report modification dates when the content has a recorded revision.
  const pages: MetadataRoute.Sitemap = routes.map(path => ({ url: baseUrl + path }));
  for (const { slug, frontmatter } of posts) {
    const url = `${baseUrl}/blog/${slug}`;
    if (frontmatter.canonical && new URL(frontmatter.canonical, baseUrl).href !== url) continue;
    pages.push({ url, lastModified: new Date(frontmatter.updatedAt ?? frontmatter.publishedAt) });
  }
  return pages;
}
