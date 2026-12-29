import { MARKDOWN_SLUGS, pageMarkdown } from "@/lib/markdown";

export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return MARKDOWN_SLUGS.map((slug) => ({ slug: slug.split("/") }));
}

export async function GET(_request: Request, ctx: RouteContext<"/md/[...slug]">) {
  const { slug } = await ctx.params;
  const markdown = pageMarkdown(slug.join("/"));
  if (!markdown) return new Response("Not found", { status: 404 });
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "X-Robots-Tag": "noindex",
    },
  });
}
