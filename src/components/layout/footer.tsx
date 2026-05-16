export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container flex flex-col items-center justify-between gap-2 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          Blog Educacional — Tech Challenge FIAP Fase 3 · {new Date().getFullYear()}
        </p>
        <p className="text-xs">
          Frontend Next.js · Backend NestJS
        </p>
      </div>
    </footer>
  );
}
