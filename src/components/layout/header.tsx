import Link from "next/link";
import { BookOpen, LogIn, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getSessionUser, isProfessor } from "@/lib/auth/session";
import { UserMenu } from "@/components/layout/user-menu";

export function Header() {
  const user = getSessionUser();
  const canManage = isProfessor(user);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <BookOpen className="h-5 w-5 text-primary" />
          <span>Blog Educacional</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/">Posts</Link>
          </Button>

          {canManage ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/admin">Administração</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/posts/new">
                  <Plus className="mr-1 h-4 w-4" /> Novo post
                </Link>
              </Button>
              <UserMenu user={user!} />
            </>
          ) : (
            <Button asChild size="sm">
              <Link href="/login">
                <LogIn className="mr-1 h-4 w-4" /> Entrar
              </Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
