import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { LoginForm } from "@/components/auth/login-form";

interface LoginPageProps {
  searchParams?: { next?: string };
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  const next = searchParams?.next;

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-10">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-brand/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-lu-surface-container-high/50 blur-[100px]" />

      <div className="relative z-10 w-full max-w-md">
        <div className="glass-card rounded-2xl p-8 md:p-10">
          {/* Brand */}
          <div className="mb-8 flex flex-col items-center gap-2">
            <span className="text-2xl font-bold text-brand">EduFocus</span>
            <div className="h-0.5 w-10 rounded-full bg-brand/40" />
          </div>

          <h1 className="mb-1 text-center text-2xl font-bold text-lu-on-surface">
            Acesso do Professor
          </h1>
          <p className="mb-8 text-center text-sm text-lu-on-surface-variant">
            Entre com seu e-mail e senha para gerenciar os posts.
          </p>

          <LoginForm next={next} />

          <div className="mt-8 border-t border-lu-outline-variant/20 pt-6">
            <Link
              href="/"
              className="flex items-center justify-center gap-1.5 text-sm text-lu-on-surface-variant transition-colors hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              Voltar para a página de posts
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
