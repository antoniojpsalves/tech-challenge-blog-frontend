import Link from "next/link";
import { Plus, Pencil, LayoutDashboard, Eye, Clock, FileText } from "lucide-react";

import { DeletePostButton } from "@/components/posts/delete-post-button";
import { listPosts } from "@/lib/api/posts";
import { formatDate, truncate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const posts = await listPosts();

  const totalPosts = posts.length;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 md:px-12 md:py-12">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-lu-on-surface-variant">
            <LayoutDashboard className="h-4 w-4" />
            <span>Painel do Professor</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-lu-on-surface md:text-4xl">
            Administração
          </h1>
          <p className="mt-1 text-base text-lu-on-surface-variant">
            Gerencie suas postagens educacionais e monitore o engajamento.
          </p>
        </div>
        <Link
          href="/posts/new"
          className="btn-brand flex w-fit items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
        >
          <Plus className="h-4 w-4" />
          Novo Post
        </Link>
      </div>

      {/* Stats bento */}
      <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass-card rounded-xl p-6">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lu-on-surface-variant">
            <FileText className="h-3.5 w-3.5" />
            Total de Posts
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-brand">{totalPosts}</span>
            <span className="text-sm font-semibold text-emerald-500">publicados</span>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lu-on-surface-variant">
            <Eye className="h-3.5 w-3.5" />
            Visualizações
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-lu-on-surface">—</span>
            <span className="text-sm font-semibold text-lu-on-surface-variant">em breve</span>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lu-on-surface-variant">
            <Clock className="h-3.5 w-3.5" />
            Tempo Médio
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-lu-on-surface">—</span>
            <span className="text-sm font-semibold text-lu-on-surface-variant">em breve</span>
          </div>
        </div>
      </section>

      {/* Posts table */}
      <section className="glass-card overflow-hidden rounded-2xl">
        {/* Table header */}
        <div className="flex flex-col gap-3 border-b border-lu-outline-variant/20 p-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-semibold text-lu-on-surface">
            Postagens Publicadas
          </h2>
          <span className="text-sm text-lu-on-surface-variant">
            Mostrando {totalPosts} {totalPosts === 1 ? "postagem" : "postagens"}
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-base font-medium text-lu-on-surface">
              Nenhum post publicado ainda.
            </p>
            <p className="mt-1 text-sm text-lu-on-surface-variant">
              Crie o primeiro post para ele aparecer aqui.
            </p>
            <Link
              href="/posts/new"
              className="btn-brand mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
            >
              <Plus className="h-4 w-4" /> Criar post
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-lu-outline-variant/10 bg-lu-surface-container/50">
                    {["Título", "Autor", "Data", "Prévia", "Ações"].map((h, i) => (
                      <th
                        key={h}
                        className={`px-6 py-4 text-xs font-bold uppercase tracking-widest text-lu-on-surface-variant ${i === 4 ? "text-right" : ""}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-lu-outline-variant/10">
                  {posts.map((post) => (
                    <tr
                      key={post.id}
                      className="group transition-colors hover:bg-white/[0.03] dark:hover:bg-white/[0.03]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex flex-col gap-0.5">
                          <Link
                            href={`/posts/${post.id}`}
                            className="font-medium text-lu-on-surface transition-colors group-hover:text-brand"
                          >
                            {post.title}
                          </Link>
                        </div>
                      </td>
                      <td className="px-6 py-5 text-sm text-lu-on-surface">
                        {post.author}
                      </td>
                      <td className="px-6 py-5 text-sm text-lu-on-surface-variant">
                        {formatDate(post.createdAt)}
                      </td>
                      <td className="hidden max-w-[260px] px-6 py-5 text-sm text-lu-on-surface-variant lg:table-cell">
                        {truncate(post.content, 100)}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/posts/${post.id}/edit`}
                            aria-label={`Editar ${post.title}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-lu-on-surface-variant transition-colors hover:bg-lu-surface-container hover:text-brand"
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                          <DeletePostButton postId={post.id} postTitle={post.title} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="divide-y divide-lu-outline-variant/10 md:hidden">
              {posts.map((post) => (
                <div key={post.id} className="p-5">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <Link
                      href={`/posts/${post.id}`}
                      className="font-semibold leading-snug text-lu-on-surface transition-colors hover:text-brand"
                    >
                      {post.title}
                    </Link>
                    <div className="flex shrink-0 items-center gap-1">
                      <Link
                        href={`/posts/${post.id}/edit`}
                        aria-label={`Editar ${post.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-lu-on-surface-variant transition-colors hover:text-brand"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <DeletePostButton postId={post.id} postTitle={post.title} />
                    </div>
                  </div>
                  <p className="text-xs text-lu-on-surface-variant">
                    {post.author} · {formatDate(post.createdAt)}
                  </p>
                  <p className="mt-2 text-sm text-lu-on-surface-variant/70">
                    {truncate(post.content, 120)}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
