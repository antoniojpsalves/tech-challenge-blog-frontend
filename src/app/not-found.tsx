import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-semibold">Página não encontrada</h2>
      <p className="mt-2 max-w-md text-muted-foreground">
        A rota que você tentou acessar não existe.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Ir para a lista de posts</Link>
      </Button>
    </div>
  );
}
