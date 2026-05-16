"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import {
  createPost,
  deletePost,
  postsTags,
  updatePost,
} from "@/lib/api/posts";
import { ApiError } from "@/types";

const PostSchema = z.object({
  title: z.string().min(5, "O título deve conter no mínimo 5 caracteres"),
  content: z.string().min(10, "O conteúdo deve ser mais detalhado"),
  author: z.string().min(3, "O nome do autor é obrigatório"),
});

export interface PostActionState {
  ok: boolean;
  message?: string;
  fieldErrors?: Partial<Record<"title" | "content" | "author", string>>;
}

function toFieldErrors(error: z.ZodError): PostActionState["fieldErrors"] {
  const out: PostActionState["fieldErrors"] = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (key === "title" || key === "content" || key === "author") {
      out[key] = issue.message;
    }
  }
  return out;
}

export async function createPostAction(
  _prev: PostActionState | undefined,
  formData: FormData,
): Promise<PostActionState> {
  const parsed = PostSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
    author: formData.get("author"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Verifique os campos destacados.",
      fieldErrors: toFieldErrors(parsed.error),
    };
  }

  let id: string;
  try {
    const created = await createPost(parsed.data);
    id = created.id;
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof ApiError
          ? error.message
          : "Falha ao criar o post. Tente novamente.",
    };
  }

  revalidateTag(postsTags.all);
  redirect(`/posts/${id}`);
}

export async function updatePostAction(
  postId: string,
  _prev: PostActionState | undefined,
  formData: FormData,
): Promise<PostActionState> {
  const parsed = PostSchema.partial().safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
    author: formData.get("author"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "Verifique os campos destacados.",
      fieldErrors: toFieldErrors(parsed.error),
    };
  }

  try {
    await updatePost(postId, parsed.data);
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof ApiError
          ? error.message
          : "Falha ao atualizar o post.",
    };
  }

  revalidateTag(postsTags.all);
  redirect(`/posts/${postId}`);
}

export async function deletePostAction(postId: string): Promise<void> {
  try {
    await deletePost(postId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      // já não existe — segue o fluxo
    } else {
      throw error;
    }
  }
  revalidateTag(postsTags.all);
  redirect("/admin");
}
