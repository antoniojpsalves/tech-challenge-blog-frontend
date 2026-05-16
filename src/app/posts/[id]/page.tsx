import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Pencil, User as UserIcon, Tag, ThumbsUp, Share2 } from "lucide-react";

import { formatDate } from "@/lib/utils";
import { getPost } from "@/lib/api/posts";
import { getSessionUser, isProfessor } from "@/lib/auth/session";

interface PostPageProps {
  params: { id: string };
}

export default async function PostPage({ params }: PostPageProps) {
  const [post, user] = await Promise.all([
    getPost(params.id),
    Promise.resolve(getSessionUser()),
  ]);

  if (!post) notFound();

  const canEdit = isProfessor(user);

  return (
    <div className="mx-auto max-w-[1280px] px-4 md:px-12">
      {/* Hero banner */}
      <div className="relative mb-0 h-[280px] w-full overflow-hidden rounded-b-none md:h-[420px]">
        <div className="h-full w-full bg-gradient-to-br from-lu-surface-container-high via-lu-surface-container to-lu-surface-container-low" />
        <div className="absolute inset-0 bg-gradient-to-t from-lu-surface via-lu-surface/50 to-transparent" />

        <div className="absolute bottom-0 left-0 w-full px-4 pb-10 md:px-12">
          <div className="max-w-3xl">
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-lu-surface-container px-3 py-1 text-xs font-semibold text-lu-on-surface-variant">
                Post Educacional
              </span>
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-lu-on-surface sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-1.5 font-semibold text-brand">
                <UserIcon className="h-4 w-4" /> {post.author}
              </span>
              <span className="text-lu-on-surface-variant/50">•</span>
              <span className="flex items-center gap-1.5 text-lu-on-surface-variant">
                <CalendarDays className="h-4 w-4" /> {formatDate(post.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content layout */}
      <div className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-12">
        {/* Main article */}
        <article className="lg:col-span-8">
          <Link
            href="/"
            className="mb-8 flex items-center gap-1.5 text-sm font-medium text-lu-on-surface-variant transition-colors hover:text-brand"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar para a lista
          </Link>

          {canEdit && (
            <div className="mb-8 flex gap-3">
              <Link
                href={`/posts/${post.id}/edit`}
                className="flex items-center gap-1.5 rounded-lg border border-lu-outline-variant/30 bg-lu-surface-container px-4 py-2 text-sm font-medium text-lu-on-surface transition-colors hover:border-brand/30 hover:text-brand"
              >
                <Pencil className="h-4 w-4" /> Editar post
              </Link>
            </div>
          )}

          {/* Article body */}
          <div className="glass-card rounded-2xl p-6 md:p-10">
            {post.updatedAt !== post.createdAt && (
              <p className="mb-6 text-xs italic text-lu-on-surface-variant/60">
                Atualizado em {formatDate(post.updatedAt)}
              </p>
            )}
            <div className="prose max-w-none whitespace-pre-wrap text-base leading-[1.8] text-lu-on-surface-variant">
              {post.content}
            </div>
          </div>

          {/* Tags & actions */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-lu-outline-variant/20 bg-lu-surface-container px-6 py-4">
            <div className="flex items-center gap-2 text-sm text-lu-on-surface-variant">
              <Tag className="h-4 w-4 text-brand" />
              <span className="rounded-full border border-lu-outline-variant/30 bg-lu-surface-container-high px-3 py-0.5 text-xs">
                Educação
              </span>
              <span className="rounded-full border border-lu-outline-variant/30 bg-lu-surface-container-high px-3 py-0.5 text-xs">
                Tecnologia
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1.5 text-sm text-lu-on-surface-variant transition-colors hover:text-brand">
                <ThumbsUp className="h-4 w-4" /> Curtir
              </button>
              <button className="flex items-center gap-1.5 text-sm text-lu-on-surface-variant transition-colors hover:text-brand">
                <Share2 className="h-4 w-4" /> Compartilhar
              </button>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="mb-4 text-base font-semibold text-lu-on-surface">
              Sobre o autor
            </h3>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <UserIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-lu-on-surface">
                  {post.author}
                </p>
                <p className="text-xs text-lu-on-surface-variant">Professor</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h3 className="mb-4 text-base font-semibold text-lu-on-surface">
              Newsletter
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-lu-on-surface-variant">
              Receba os melhores insights sobre educação e tecnologia no seu e-mail.
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="seu@email.com"
                className="w-full rounded-lg border border-lu-outline-variant/30 bg-lu-surface-container-lowest px-4 py-2 text-sm text-lu-on-surface placeholder:text-lu-on-surface-variant/50 focus:border-brand/50 focus:outline-none focus:ring-1 focus:ring-brand/30"
              />
              <button className="btn-brand w-full rounded-lg py-2.5 text-sm font-bold">
                Inscrever-se
              </button>
            </div>
          </div>

          <Link
            href="/"
            className="glass-card group flex items-center justify-between rounded-2xl p-5 transition-colors hover:border-brand/30"
          >
            <span className="text-sm font-medium text-lu-on-surface-variant group-hover:text-lu-on-surface">
              Ver todos os posts
            </span>
            <ArrowLeft className="h-4 w-4 rotate-180 text-brand" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
