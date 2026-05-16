import { Suspense } from "react";

import { PostCard } from "@/components/posts/post-card";
import { SearchBar } from "@/components/posts/search-bar";
import { NewsletterForm } from "@/components/posts/newsletter-form";
import { listPosts, searchPosts } from "@/lib/api/posts";
import type { Post } from "@/types";

interface HomePageProps {
  searchParams?: { q?: string };
}

export default function HomePage({ searchParams }: HomePageProps) {
  const query = searchParams?.q?.trim() ?? "";

  return (
    <div className="mx-auto max-w-[1280px] px-4 md:px-12">
      {/* Hero */}
      {!query && (
        <section className="pb-10 pt-16 md:pt-20">
          <div className="flex flex-col items-start gap-4">
            <span className="rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand">
              Destaque
            </span>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-lu-on-surface sm:text-5xl md:text-6xl">
              Descubra novos horizontes na{" "}
              <span className="text-brand">educação digital</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-lu-on-surface-variant">
              Conteúdos publicados por professores para apoiar o aprendizado.
              Use a busca para encontrar um tema específico.
            </p>
          </div>
        </section>
      )}

      {/* Search bar */}
      <section className={query ? "py-10" : "pb-14"}>
        <h2 className="mb-6 text-center text-2xl font-semibold text-lu-on-surface">
          {query ? `Resultados para "${query}"` : "O que você quer aprender hoje?"}
        </h2>
        <SearchBar initialQuery={query} />
      </section>

      {/* Posts grid */}
      <section className="pb-20">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-lu-on-surface">
            {query ? "Posts encontrados" : "Posts Recentes"}
          </h3>
        </div>

        <Suspense key={query} fallback={<PostsListSkeleton />}>
          <PostsList query={query} />
        </Suspense>
      </section>

      {/* Newsletter */}
      {!query && <NewsletterSection />}
    </div>
  );
}

async function PostsList({ query }: { query: string }) {
  const posts: Post[] = query ? await searchPosts(query) : await listPosts();

  if (!posts.length) {
    return (
      <div className="glass-card rounded-2xl px-6 py-16 text-center">
        <p className="text-base font-semibold text-lu-on-surface">
          {query
            ? `Nenhum post encontrado para "${query}".`
            : "Ainda não há posts publicados."}
        </p>
        <p className="mt-2 text-sm text-lu-on-surface-variant">
          {query
            ? "Tente outra palavra-chave ou limpe o filtro."
            : "Quando um professor publicar, ele aparecerá aqui."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

function PostsListSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="glass-card h-64 animate-pulse rounded-2xl"
        />
      ))}
    </div>
  );
}

function NewsletterSection() {
  return (
    <section className="relative mb-20 overflow-hidden rounded-3xl border border-lu-outline-variant/20 bg-lu-surface-container px-6 py-14 md:px-12">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-brand/10 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center justify-between gap-8 md:flex-row">
        <div className="max-w-lg text-center md:text-left">
          <h2 className="mb-3 text-2xl font-bold text-lu-on-surface md:text-3xl">
            Mantenha seu foco afiado
          </h2>
          <p className="text-base leading-relaxed text-lu-on-surface-variant">
            Assine nossa newsletter e receba conteúdos exclusivos sobre
            educação, tecnologia e produtividade diretamente no seu e-mail.
          </p>
        </div>

        <NewsletterForm />
      </div>
    </section>
  );
}
