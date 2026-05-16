"use client";

import { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { toast } from "sonner";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import { loginAction, type LoginActionState } from "@/app/actions/auth";

const initialState: LoginActionState = { ok: true };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-brand mt-2 w-full rounded-lg py-3.5 text-sm font-bold uppercase tracking-widest shadow-lg shadow-brand/20 disabled:opacity-70"
    >
      {pending ? "Entrando…" : "Entrar na Plataforma"}
    </button>
  );
}

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction] = useFormState(loginAction, initialState);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (state?.ok === false && state.message) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-5">
      {next && <input type="hidden" name="next" value={next} />}

      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="block text-xs font-semibold uppercase tracking-wider text-lu-on-surface-variant"
        >
          E-mail
        </label>
        <div className="group relative">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-lu-outline transition-colors group-focus-within:text-brand" />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="nome@edufocus.com"
            className="w-full rounded-lg border border-lu-outline-variant/40 bg-lu-surface-container-lowest py-3 pl-11 pr-4 text-sm text-lu-on-surface placeholder:text-lu-on-surface-variant/40 transition-colors focus:border-brand/50 focus:outline-none focus:ring-1 focus:ring-brand/30"
          />
        </div>
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="password"
            className="block text-xs font-semibold uppercase tracking-wider text-lu-on-surface-variant"
          >
            Senha
          </label>
          <button
            type="button"
            className="text-xs text-brand transition-opacity hover:opacity-80"
          >
            Esqueci minha senha
          </button>
        </div>
        <div className="group relative">
          <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-lu-outline transition-colors group-focus-within:text-brand" />
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            minLength={6}
            placeholder="••••••••"
            className="w-full rounded-lg border border-lu-outline-variant/40 bg-lu-surface-container-lowest py-3 pl-11 pr-11 text-sm text-lu-on-surface placeholder:text-lu-on-surface-variant/40 transition-colors focus:border-brand/50 focus:outline-none focus:ring-1 focus:ring-brand/30"
          />
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-lu-outline transition-colors hover:text-lu-on-surface"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {state?.ok === false && state.message ? (
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.message}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
