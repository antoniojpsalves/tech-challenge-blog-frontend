"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function SearchBar({ initialQuery }: { initialQuery?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(initialQuery ?? "");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setValue(initialQuery ?? "");
  }, [initialQuery]);

  function pushQuery(next: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (next.trim()) {
      params.set("q", next.trim());
    } else {
      params.delete("q");
    }
    const qs = params.toString();
    router.push(qs ? `/?${qs}` : "/");
  }

  function handleChange(next: string) {
    setValue(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => pushQuery(next), 350);
  }

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (timer.current) clearTimeout(timer.current);
        pushQuery(value);
      }}
      className="w-full"
    >
      <div className="mx-auto flex max-w-2xl items-center overflow-hidden rounded-2xl border border-lu-outline-variant/30 bg-lu-surface-container shadow-sm transition-shadow focus-within:border-brand/40 focus-within:shadow-md">
        <Search className="ml-5 h-5 w-5 shrink-0 text-lu-on-surface-variant" />
        <input
          aria-label="Buscar posts"
          placeholder="Pesquisar por tópicos, autores ou categorias…"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          className="flex-1 bg-transparent px-4 py-4 text-base text-lu-on-surface placeholder:text-lu-on-surface-variant/50 focus:outline-none"
        />
        {value && (
          <button
            type="button"
            aria-label="Limpar busca"
            onClick={() => handleChange("")}
            className="mr-2 rounded-full p-1.5 text-lu-on-surface-variant transition-colors hover:text-brand"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          type="submit"
          className="btn-brand m-2 rounded-xl px-6 py-3 text-sm font-bold"
        >
          Buscar
        </button>
      </div>
    </form>
  );
}
