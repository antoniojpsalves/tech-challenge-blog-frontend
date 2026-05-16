import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { PostForm } from "@/components/posts/post-form";
import { updatePostAction } from "@/app/actions/posts";
import { getPost } from "@/lib/api/posts";

interface EditPostPageProps {
  params: { id: string };
}

export const dynamic = "force-dynamic";

export default async function EditPostPage({ params }: EditPostPageProps) {
  const post = await getPost(params.id);
  if (!post) notFound();

  const boundAction = updatePostAction.bind(null, post.id);

  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 md:px-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-lu-outline">
        <Link href="/" className="transition-colors hover:text-brand">Posts</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/posts/${post.id}`}
          className="max-w-[200px] truncate transition-colors hover:text-brand"
        >
          {post.title}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-lu-on-surface-variant">Editar</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-lu-on-surface">
          Editar Post
        </h1>
        <p className="mt-2 text-base text-lu-on-surface-variant">
          Atualize o conteúdo do post selecionado.
        </p>
      </div>

      {/* Form card */}
      <div className="glass-card rounded-2xl p-6 md:p-10">
        <PostForm
          action={boundAction}
          defaultValues={{
            title: post.title,
            content: post.content,
            author: post.author,
          }}
          submitLabel="Salvar alterações"
          pendingLabel="Salvando…"
        />
      </div>
    </div>
  );
}
