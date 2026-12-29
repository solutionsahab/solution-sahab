import { MetadataRoute } from "next";
import { getLastChanged, getPublishedPosts } from "@/lib/blog";
import { USE_CASE_PAGES } from "@/lib/use-case-pages";
import { CITY_PAGES } from "@/lib/city-pages";
import { PRODUCT_CONFIGS, type ProductPageConfig } from "@/lib/product-page-configs";

const productImages = (c: ProductPageConfig) => [
  c.hero.heroImage,
  c.benefits.image,
  ...c.applications.areas.map((a) => a.imageUrl),
];

function imageOwners(baseUrl: string): Map<string, string[]> {
  const pages: [string, (string | undefined)[]][] = [
    ...Object.values(PRODUCT_CONFIGS).map((c) => [c.metadata.canonical, productImages(c)] as [string, string[]]),
    ...Object.values(USE_CASE_PAGES).map((c) => [c.metadata.canonical, productImages(c)] as [string, string[]]),
    ...Object.values(CITY_PAGES).map((c) => [c.metadata.canonical, productImages(c)] as [string, string[]]),
    ...getPublishedPosts().map((p): [string, (string | undefined)[]] => [
      `${baseUrl}/${p.slug}`,
      [p.image?.src, ...(p.images ?? []).map((i) => i.src)],
    ]),
  ];
  const claimed = new Set<string>();
  const owners = new Map<string, string[]>();
  for (const [url, srcs] of pages) {
    const own = srcs.filter((s): s is string => !!s && !claimed.has(s));
    own.forEach((s) => claimed.add(s));
    if (own.length) owners.set(url, [...new Set(own)].map((s) => (s.startsWith("http") ? s : `${baseUrl}${s}`)));
  }
  return owners;
}

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://solutionsahab.com";

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/invisible-grills`,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/pleated-mesh`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/honeycomb-partition`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/aluminum-mesh-partition`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/automatic-weather-screen`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/skylight`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/retractable-roof`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ceiling-cloth-hanger`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/who-we-are`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact-us`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gallery`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/our-team`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/where-we-work`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog-list`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const blogPosts: MetadataRoute.Sitemap = getPublishedPosts().map((post) => ({
    url: `${baseUrl}/${post.slug}`,
    lastModified: getLastChanged(post),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const useCasePages: MetadataRoute.Sitemap = Object.values(USE_CASE_PAGES).map((page) => ({
    url: `${baseUrl}/${page.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const cityPages: MetadataRoute.Sitemap = Object.values(CITY_PAGES).map((page) => ({
    url: page.metadata.canonical,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const owners = imageOwners(baseUrl);
  return [...staticPages, ...useCasePages, ...cityPages, ...blogPosts].map((entry) => {
    const images = owners.get(entry.url);
    return images ? { ...entry, images } : entry;
  });
}
