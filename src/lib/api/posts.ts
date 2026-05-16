import "server-only";

import { http } from "@/lib/api/http";
import type { Post } from "@/types";

export interface CreatePostInput {
  title: string;
  content: string;
  author: string;
}

export type UpdatePostInput = Partial<CreatePostInput>;

const REVALIDATE_TAG = "posts";

export async function listPosts(): Promise<Post[]> {
  return http<Post[]>("/posts", {
    next: { tags: [REVALIDATE_TAG], revalidate: 30 },
  });
}

export async function searchPosts(query: string): Promise<Post[]> {
  if (!query.trim()) return listPosts();
  const params = new URLSearchParams({ q: query.trim() });
  return http<Post[]>(`/posts/search?${params.toString()}`, {
    cache: "no-store",
  });
}

export async function getPost(id: string): Promise<Post | null> {
  try {
    return await http<Post>(`/posts/${id}`, {
      next: { tags: [REVALIDATE_TAG, `post:${id}`], revalidate: 30 },
    });
  } catch (error) {
    if (
      error instanceof Error &&
      "status" in error &&
      (error as { status: number }).status === 404
    ) {
      return null;
    }
    throw error;
  }
}

export async function createPost(input: CreatePostInput): Promise<Post> {
  return http<Post>("/posts", {
    method: "POST",
    body: input,
    auth: true,
  });
}

export async function updatePost(
  id: string,
  input: UpdatePostInput,
): Promise<Post> {
  return http<Post>(`/posts/${id}`, {
    method: "PATCH",
    body: input,
    auth: true,
  });
}

export async function deletePost(id: string): Promise<Post> {
  return http<Post>(`/posts/${id}`, {
    method: "DELETE",
    auth: true,
  });
}

export const postsTags = { all: REVALIDATE_TAG };
