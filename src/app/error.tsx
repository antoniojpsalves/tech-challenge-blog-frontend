"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Hook futuro para Sentry / logger
    console.error(error);
  }, [error]);

  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-semibold">Algo deu errado</h2>
      <p className="mt-2 max-w-md text-muted-foreground">
        Não foi possível carregar esta página. Verifique se o backend está
        rodando em <code className="font-mono">API_URL</code> e tente novamente.
      </p>
      <Button onClick={() => reset()} className="mt-6">
        Tentar novamente
      </Button>
    </div>
  );
}
