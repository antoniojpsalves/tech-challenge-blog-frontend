import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function PostNotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-semibold">Post não encontrado</h2>
      <p className="mt-2 max-w-md text-muted-foreground">
        O conteúdo que você procura pode ter sido removido ou nunca existiu.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Voltar para a lista de posts</Link>
      </Button>
    </div>
  );
}
