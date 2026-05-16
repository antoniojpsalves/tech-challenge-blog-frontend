import Link from "next/link";

import { LoginForm } from "@/components/auth/login-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface LoginPageProps {
  searchParams?: { next?: string };
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  const next = searchParams?.next;

  return (
    <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center py-10">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl">Acesso de professores</CardTitle>
          <CardDescription>
            Entre com seu e-mail e senha para gerenciar os posts do blog.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm next={next} />
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Apenas alunos? <Link href="/" className="underline">Ver posts</Link>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
