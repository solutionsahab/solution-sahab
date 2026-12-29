import { BLOG_POSTS, formatPostDate, getBlogPost, unlinkHiddenPosts, type BlogPost } from "@/lib/blog";
import { CITY_PAGES } from "@/lib/city-pages";
import { CONTACT_INFO } from "@/lib/constants";
import { PRODUCT_CONFIGS, type ProductPageConfig } from "@/lib/product-page-configs";
import { USE_CASE_PAGES } from "@/lib/use-case-pages";

const SITE = "https://solutionsahab.com";

const PAGES = new Map<string, ProductPageConfig>(
  [...Object.values(PRODUCT_CONFIGS), ...Object.values(USE_CASE_PAGES), ...Object.values(CITY_PAGES)].map(
    (config) => [config.slug, config],
  ),
);

export const MARKDOWN_SLUGS = [...PAGES.keys(), ...BLOG_POSTS.map((post) => post.slug)];

export function markdownPathFor(pathname: string): string | undefined {
  if (pathname === "/") return "/home.md";
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  return PAGES.has(slug) || getBlogPost(slug) ? `/md/${slug}` : undefined;
}

const absolute = (text: string) => unlinkHiddenPosts(text).replace(/\]\(\//g, `](${SITE}/`);

const contactFooter = (path: string) =>
  [
    "## Contact",
    `- Phone / WhatsApp: ${CONTACT_INFO.PHONE_PRIMARY}`,
    `- Email: ${CONTACT_INFO.EMAIL}`,
    `- Book a free site visit: ${SITE}/${path}#booking-form`,
    `- Web page: ${SITE}/${path}`,
  ].join("\n");

function productMarkdown(c: ProductPageConfig): string {
  const out = [
    `# ${c.hero.productName}`,
    c.hero.tagline,
    c.hero.badges.map((b) => `- ${b}`).join("\n"),
    `## ${c.overview.title}`,
    c.overview.leadParagraph,
    c.overview.secondaryParagraph,
    c.overview.bullets.map((b) => `- **${b.label}:** ${b.text}`).join("\n"),
    `## ${c.benefits.title}`,
    c.benefits.subtitle,
    c.benefits.benefits.map((b) => `- **${b.title}:** ${b.description}`).join("\n"),
  ];
  if (c.specs?.specs?.length) {
    out.push(
      `## ${c.specs.title ?? "Technical Specification"}`,
      c.specs.specs.map((s) => `- **${s.label}:** ${s.val}`).join("\n"),
    );
  }
  out.push(
    `## ${c.applications.title ?? "Where Can You Install This?"}`,
    c.applications.areas.map((a) => `- **${a.title}:** ${a.desc}`).join("\n"),
    "## FAQs",
    c.faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n"),
    contactFooter(c.slug),
  );
  return out.filter(Boolean).join("\n\n") + "\n";
}

function postMarkdown(p: BlogPost): string {
  const updated = p.dateUpdated ? ` Updated on ${formatPostDate(p.dateUpdated)}.` : "";
  const out = [`# ${p.title}`, `Published ${p.dateLabel} by Solution Sahab.${updated}`, p.description];
  for (const s of p.sections) {
    out.push(`## ${s.heading}`, ...s.paragraphs.map(absolute));
    if (s.items?.length) out.push(s.items.map((item, index) => `${s.ordered ? `${index + 1}.` : "-"} ${absolute(item)}`).join("\n"));
  }
  out.push(contactFooter(p.slug));
  return out.join("\n\n") + "\n";
}

export function pageMarkdown(slug: string): string | undefined {
  const page = PAGES.get(slug);
  if (page) return productMarkdown(page);
  const post = getBlogPost(slug);
  return post && postMarkdown(post);
}
