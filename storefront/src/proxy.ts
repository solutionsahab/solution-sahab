// File: src/proxy.ts
import { NextResponse, type NextRequest } from "next/server";
import { markdownPathFor } from "@/lib/markdown";

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Old query-style blog list links (/blog-list?cat=Mesh&page=2) moved to prebuilt paths (/blog-list/mesh/2).
  if (pathname === "/blog-list" && (searchParams.has("cat") || searchParams.has("page"))) {
    const cat = (searchParams.get("cat") ?? "all").toLowerCase();
    const page = Number.parseInt(searchParams.get("page") ?? "1", 10) || 1;
    const url = request.nextUrl.clone();
    url.search = "";
    url.pathname =
      page > 1
        ? `/blog-list/${cat}/${page}`
        : cat === "all"
          ? "/blog-list"
          : `/blog-list/${cat}`;
    return NextResponse.redirect(url, 308);
  }

  // Agents asking for Markdown get it instead of the HTML page; both answers vary on Accept
  // so a cache never hands HTML to an agent (or Markdown to a browser).
  const markdownPath = markdownPathFor(pathname);
  if (!markdownPath) return NextResponse.next();

  const response = request.headers.get("accept")?.includes("text/markdown")
    ? NextResponse.rewrite(new URL(markdownPath, request.url))
    : NextResponse.next();
  response.headers.set("Vary", "Accept");
  response.headers.set(
    "Link",
    `<${markdownPath}>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"`,
  );
  return response;
}

export const config = {
  // Pages only: skip API routes, Next internals and files with an extension (llms.txt, home.md, images).
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
