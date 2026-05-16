import Link from "next/link";

import { HeaderNav } from "@/components/layout/header-nav";
import { getSessionUser, isProfessor } from "@/lib/auth/session";

export function Header() {
  const user = getSessionUser();
  const canManage = isProfessor(user);

  return (
    <header className="glass-nav sticky top-0 z-50 w-full">
      <div className="relative mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 md:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 tracking-tight"
        >
          <span className="text-xl font-bold text-brand">EduFocus</span>
        </Link>

        <HeaderNav user={user ?? null} canManage={canManage} />
      </div>
    </header>
  );
}
