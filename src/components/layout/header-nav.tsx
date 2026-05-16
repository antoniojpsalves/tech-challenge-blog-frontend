"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, BookOpenText, Plus, LayoutDashboard } from "lucide-react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserMenu } from "@/components/layout/user-menu";
import type { SessionUser } from "@/types";

interface HeaderNavProps {
  user: SessionUser | null;
  canManage: boolean;
}

export function HeaderNav({ user, canManage }: HeaderNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop nav */}
      <nav className="hidden items-center gap-6 md:flex">
        <Link
          href="/"
          className="text-sm font-medium text-lu-on-surface-variant transition-colors duration-200 hover:text-brand"
        >
          Posts
        </Link>
        {canManage && (
          <>
            <Link
              href="/admin"
              className="text-sm font-medium text-lu-on-surface-variant transition-colors duration-200 hover:text-brand"
            >
              Administração
            </Link>
            <Link
              href="/posts/new"
              className="btn-brand flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold"
            >
              <Plus className="h-4 w-4" />
              Novo post
            </Link>
          </>
        )}
      </nav>

      {/* Desktop right actions */}
      <div className="hidden items-center gap-3 md:flex">
        <ThemeToggle />
        {canManage && user ? (
          <UserMenu user={user} />
        ) : (
          <Link
            href="/login"
            className="btn-brand rounded-lg px-5 py-2 text-sm font-bold"
          >
            Entrar
          </Link>
        )}
      </div>

      {/* Mobile right actions */}
      <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-lu-outline-variant text-lu-on-surface-variant transition-colors hover:border-brand hover:text-brand"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="glass-nav absolute left-0 top-full z-40 w-full border-t border-lu-outline-variant/30 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 text-base font-medium text-lu-on-surface-variant hover:text-brand"
            >
              <BookOpenText className="h-4 w-4" />
              Posts
            </Link>
            {canManage && (
              <>
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 text-base font-medium text-lu-on-surface-variant hover:text-brand"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Administração
                </Link>
                <Link
                  href="/posts/new"
                  onClick={() => setOpen(false)}
                  className="btn-brand flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold"
                >
                  <Plus className="h-4 w-4" />
                  Novo post
                </Link>
              </>
            )}
            {!canManage && (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="btn-brand rounded-lg px-4 py-2.5 text-center text-sm font-bold"
              >
                Entrar
              </Link>
            )}
            {canManage && user && (
              <div className="mt-2 border-t border-lu-outline-variant/30 pt-4">
                <UserMenu user={user} />
              </div>
            )}
          </nav>
        </div>
      )}
    </>
  );
}
