const INTERNAL_LINK = /\[([^\]]+)\]\(\/([^)\s#?]+)[^)\s]*\)/g;

export function isPublished(post: { datePublished: string }, now = new Date()): boolean {
  return new Date(post.datePublished) <= now;
}

export function unlinkSlugs(text: string, hiddenSlugs: ReadonlySet<string>): string {
  return text.replace(INTERNAL_LINK, (link, label: string, slug: string) => (hiddenSlugs.has(slug) ? label : link));
}
