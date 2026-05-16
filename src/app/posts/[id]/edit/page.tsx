import { notFound } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
    <div className="container max-w-3xl py-10">
      <Card>
        <CardHeader>
          <CardTitle>Editar post</CardTitle>
          <CardDescription>
            Atualize o conteúdo do post selecionado.
          </CardDescription>
        </CardHeader>
        <CardContent>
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
        </CardContent>
      </Card>
    </div>
  );
}
