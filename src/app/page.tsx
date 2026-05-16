import { Suspense } from "react";

import { PostCard } from "@/components/posts/post-card";
import { SearchBar } from "@/components/posts/search-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { listPosts, searchPosts } from "@/lib/api/posts";

interface HomePageProps {
  searchParams?: { q?: string };
}

export default function HomePage({ searchParams }: HomePageProps) {
  const query = searchParams?.q?.trim() ?? "";

  return (
    <div className="container py-10">
      <section className="mb-8 space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Posts educacionais
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Conteúdos publicados por professores para apoiar o aprendizado de
            todos os alunos. Use a busca para encontrar um tema específico.
          </p>
        </div>
        <SearchBar initialQuery={query} />
      </section>

      <Suspense key={query} fallback={<PostsListSkeleton />}>
        <PostsList query={query} />
      </Suspense>
    </div>
  );
}

async function PostsList({ query }: { query: string }) {
  const posts = query ? await searchPosts(query) : await listPosts();

  if (!posts.length) {
    return (
      <div className="rounded-lg border border-dashed bg-muted/40 p-10 text-center">
        <p className="text-base font-medium">
          {query
            ? `Nenhum post encontrado para "${query}".`
            : "Ainda não há posts publicados."}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {query
            ? "Tente outra palavra-chave ou limpe o filtro."
            : "Quando um professor publicar, ele aparecerá aqui."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

function PostsListSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rounded-lg border p-6">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="mt-3 h-3 w-1/2" />
          <Skeleton className="mt-6 h-3 w-full" />
          <Skeleton className="mt-2 h-3 w-5/6" />
          <Skeleton className="mt-2 h-3 w-2/3" />
        </div>
      ))}
    </div>
  );
}
