import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-lu-outline-variant/20 bg-lu-surface-container-lowest">
      <div className="mx-auto max-w-[1280px] px-4 py-10 md:px-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <span className="text-lg font-bold text-lu-on-surface">EduFocus</span>
            <p className="max-w-xs text-center text-sm text-lu-on-surface-variant md:text-left">
              Capacitando estudantes através da inteligência e do foco.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            <Link
              href="/"
              className="text-sm text-lu-on-surface-variant transition-colors hover:text-brand"
            >
              Posts
            </Link>
            <Link
              href="/login"
              className="text-sm text-lu-on-surface-variant transition-colors hover:text-brand"
            >
              Área do Professor
            </Link>
            <span className="text-sm text-lu-on-surface-variant/40">
              FIAP Tech Challenge · Fase 3
            </span>
          </nav>
        </div>

        <div className="mt-8 border-t border-lu-outline-variant/10 pt-6 text-center">
          <p className="text-xs text-lu-on-surface-variant/50">
            © {new Date().getFullYear()} EduFocus. Inteligência e Foco na Educação.
          </p>
        </div>
      </div>
    </footer>
  );
}
