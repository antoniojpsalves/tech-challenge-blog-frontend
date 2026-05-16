import Link from "next/link";
import { CalendarDays, User as UserIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate, truncate } from "@/lib/utils";
import type { Post } from "@/types";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="group">
      <Card className="h-full transition-shadow group-hover:shadow-md">
        <CardHeader>
          <CardTitle className="line-clamp-2 text-xl group-hover:text-primary">
            {post.title}
          </CardTitle>
          <CardDescription className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs">
            <span className="flex items-center gap-1">
              <UserIcon className="h-3.5 w-3.5" /> {post.author}
            </span>
            <span className="flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" />
              {formatDate(post.createdAt)}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {truncate(post.content, 200)}
          </p>
        </CardContent>
        <CardFooter>
          <span className="text-sm font-medium text-primary group-hover:underline">
            Ler post →
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
}
