import Link from "next/link";
import { CalendarDays, User as UserIcon, ArrowRight } from "lucide-react";

import { formatDate, truncate } from "@/lib/utils";
import type { Post } from "@/types";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="group block">
      <article className="glass-card hover-card-border flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300">
        {/* Top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-brand/60 to-brand/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="flex flex-1 flex-col p-6">
          {/* Meta */}
          <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-lu-on-surface-variant">
            <span className="flex items-center gap-1">
              <UserIcon className="h-3 w-3" />
              {post.author}
            </span>
            <span className="text-lu-outline-variant">•</span>
            <span className="flex items-center gap-1">
              <CalendarDays className="h-3 w-3" />
              {formatDate(post.createdAt)}
            </span>
          </div>

          {/* Title */}
          <h2 className="mb-3 line-clamp-2 text-lg font-semibold leading-snug text-lu-on-surface transition-colors duration-200 group-hover:text-brand">
            {post.title}
          </h2>

          {/* Excerpt */}
          <p className="mb-6 line-clamp-3 flex-1 text-sm leading-relaxed text-lu-on-surface-variant">
            {truncate(post.content, 200)}
          </p>

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between border-t border-lu-outline-variant/20 pt-4">
            <span className="text-xs text-lu-on-surface-variant/60">
              Post educacional
            </span>
            <span className="flex items-center gap-1 text-sm font-bold text-brand transition-transform duration-200 group-hover:translate-x-0.5">
              Ler mais
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
