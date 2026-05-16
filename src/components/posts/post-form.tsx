"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect } from "react";
import { toast } from "sonner";
import {
  Bold, Italic, List, ListOrdered, Link as LinkIcon,
  Image, Code, Quote, User, FileText,
} from "lucide-react";

import type { PostActionState } from "@/app/actions/posts";

interface PostFormProps {
  action: (
    state: PostActionState | undefined,
    formData: FormData,
  ) => Promise<PostActionState>;
  defaultValues?: {
    title?: string;
    content?: string;
    author?: string;
  };
  submitLabel: string;
  pendingLabel: string;
}

const initialState: PostActionState = { ok: true };

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-brand rounded-xl px-8 py-3 text-sm font-bold shadow-lg shadow-brand/20 disabled:opacity-70"
    >
      {pending ? pendingLabel : label}
    </button>
  );
}

export function PostForm({ action, defaultValues, submitLabel, pendingLabel }: PostFormProps) {
  const [state, formAction] = useFormState(action, initialState);

  useEffect(() => {
    if (!state.ok && state.message && !state.fieldErrors) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-8">
      {/* Title */}
      <div className="group space-y-1">
        <label
          htmlFor="title"
          className="block text-xs font-semibold uppercase tracking-wider text-lu-on-surface-variant"
        >
          Título do Post
        </label>
        <input
          id="title"
          name="title"
          defaultValue={defaultValues?.title}
          required
          minLength={5}
          placeholder="Dê um título impactante…"
          aria-invalid={Boolean(state.fieldErrors?.title)}
          className="w-full border-b-2 border-lu-outline-variant/30 bg-transparent py-3 text-xl font-semibold text-lu-on-surface placeholder:text-lu-on-surface-variant/30 transition-colors focus:border-brand focus:outline-none"
        />
        {state.fieldErrors?.title && (
          <p className="text-xs text-destructive">{state.fieldErrors.title}</p>
        )}
      </div>

      {/* Author */}
      <div className="space-y-1.5">
        <label
          htmlFor="author"
          className="block text-xs font-semibold uppercase tracking-wider text-lu-on-surface-variant"
        >
          Autor
        </label>
        <div className="relative">
          <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-lu-outline" />
          <input
            id="author"
            name="author"
            defaultValue={defaultValues?.author}
            required
            minLength={3}
            placeholder="Nome do autor"
            aria-invalid={Boolean(state.fieldErrors?.author)}
            className="w-full rounded-xl border border-lu-outline-variant/30 bg-lu-surface-container py-3 pl-11 pr-4 text-sm text-lu-on-surface placeholder:text-lu-on-surface-variant/40 focus:border-brand/50 focus:outline-none focus:ring-1 focus:ring-brand/30"
          />
        </div>
        {state.fieldErrors?.author && (
          <p className="text-xs text-destructive">{state.fieldErrors.author}</p>
        )}
      </div>

      {/* Rich text area */}
      <div className="space-y-1.5">
        <label
          htmlFor="content"
          className="block text-xs font-semibold uppercase tracking-wider text-lu-on-surface-variant"
        >
          <FileText className="mr-1 inline h-3.5 w-3.5" />
          Corpo do Conteúdo
        </label>
        <div className="overflow-hidden rounded-2xl border border-lu-outline-variant/30">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-1 border-b border-lu-outline-variant/20 bg-lu-surface-container-low px-3 py-2">
            {[
              { icon: Bold, label: "Negrito" },
              { icon: Italic, label: "Itálico" },
              { icon: List, label: "Lista" },
              { icon: ListOrdered, label: "Lista numerada" },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                title={label}
                className="rounded-lg p-2 text-lu-outline transition-colors hover:bg-lu-surface-container hover:text-brand"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
            <div className="mx-1 h-5 w-px bg-lu-outline-variant/30" />
            {[
              { icon: LinkIcon, label: "Link" },
              { icon: Image, label: "Imagem" },
              { icon: Code, label: "Código" },
              { icon: Quote, label: "Citação" },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                title={label}
                className="rounded-lg p-2 text-lu-outline transition-colors hover:bg-lu-surface-container hover:text-brand"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          {/* Textarea */}
          <textarea
            id="content"
            name="content"
            defaultValue={defaultValues?.content}
            required
            minLength={10}
            rows={16}
            placeholder="Comece a escrever aqui seu artigo educacional…"
            aria-invalid={Boolean(state.fieldErrors?.content)}
            className="w-full resize-y bg-lu-surface p-6 text-base leading-relaxed text-lu-on-surface placeholder:text-lu-on-surface-variant/30 focus:outline-none"
          />
        </div>
        {state.fieldErrors?.content && (
          <p className="text-xs text-destructive">{state.fieldErrors.content}</p>
        )}
      </div>

      {!state.ok && state.message && !state.fieldErrors && (
        <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <div className="flex justify-end gap-3">
        <button
          type="button"
          className="rounded-xl border border-lu-outline-variant/30 bg-lu-surface-container px-6 py-3 text-sm font-medium text-lu-on-surface-variant transition-colors hover:text-lu-on-surface"
        >
          Salvar rascunho
        </button>
        <SubmitButton label={submitLabel} pendingLabel={pendingLabel} />
      </div>
    </form>
  );
}
