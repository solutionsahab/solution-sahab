import React from "react";
import Link from "next/link";
import { unlinkHiddenPosts } from "@/lib/blog";

export function renderRichText(source: string): React.ReactNode[] {
  const text = unlinkHiddenPosts(source);
  const nodes: React.ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)\s]+|https:\/\/[^)\s]+)\)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined) {
      nodes.push(
        <strong key={`b-${key++}`} className="font-semibold text-neutral-950">
          {match[1]}
        </strong>
      );
    } else {
      nodes.push(
        <Link
          key={`rt-${key++}`}
          href={match[3]}
          className="text-[#1B4D8E] font-semibold underline underline-offset-2 hover:opacity-70"
        >
          {match[2]}
        </Link>
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}
