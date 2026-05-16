import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { PostForm } from "@/components/posts/post-form";
import { createPostAction } from "@/app/actions/posts";
import { getSessionUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default function NewPostPage() {
  const user = getSessionUser();

  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 md:px-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-lu-outline">
        <Link href="/" className="transition-colors hover:text-brand">Posts</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-lu-on-surface-variant">Novo Post</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-lu-on-surface">
          Criar Novo Post
        </h1>
        <p className="mt-2 text-base text-lu-on-surface-variant">
          Compartilhe seu conhecimento com a comunidade EduFocus.
        </p>
      </div>

      {/* Form card */}
      <div className="glass-card rounded-2xl p-6 md:p-10">
        <PostForm
          action={createPostAction}
          defaultValues={{ author: user?.email ?? "" }}
          submitLabel="Publicar Conteúdo"
          pendingLabel="Publicando…"
        />
      </div>
    </div>
  );
}
