import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Pencil, User as UserIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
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

  if (!post) {
    notFound();
  }

  const canEdit = isProfessor(user);

  return (
    <article className="container max-w-3xl py-10">
      <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
        <Link href="/">
          <ArrowLeft className="mr-1 h-4 w-4" /> Voltar para a lista
        </Link>
      </Button>

      <header className="space-y-4">
        <Badge variant="secondary">Post educacional</Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <UserIcon className="h-4 w-4" /> {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" /> {formatDate(post.createdAt)}
          </span>
          {post.updatedAt !== post.createdAt ? (
            <span className="text-xs italic">
              atualizado em {formatDate(post.updatedAt)}
            </span>
          ) : null}
        </div>

        {canEdit ? (
          <div className="flex gap-2 pt-2">
            <Button asChild size="sm" variant="outline">
              <Link href={`/posts/${post.id}/edit`}>
                <Pencil className="mr-1 h-4 w-4" /> Editar
              </Link>
            </Button>
          </div>
        ) : null}
      </header>

      <Separator className="my-8" />

      <div className="prose prose-slate max-w-none whitespace-pre-wrap text-base leading-relaxed">
        {post.content}
      </div>
    </article>
  );
}
