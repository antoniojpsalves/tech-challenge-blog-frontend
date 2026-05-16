import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PostForm } from "@/components/posts/post-form";
import { createPostAction } from "@/app/actions/posts";
import { getSessionUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default function NewPostPage() {
  const user = getSessionUser();

  return (
    <div className="container max-w-3xl py-10">
      <Card>
        <CardHeader>
          <CardTitle>Novo post</CardTitle>
          <CardDescription>
            Publique um novo conteúdo educacional para os alunos.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PostForm
            action={createPostAction}
            defaultValues={{ author: user?.email ?? "" }}
            submitLabel="Publicar"
            pendingLabel="Publicando…"
          />
        </CardContent>
      </Card>
    </div>
  );
}
