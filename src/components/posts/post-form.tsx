"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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

function SubmitButton({
  label,
  pendingLabel,
}: {
  label: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="min-w-[140px]">
      {pending ? pendingLabel : label}
    </Button>
  );
}

export function PostForm({
  action,
  defaultValues,
  submitLabel,
  pendingLabel,
}: PostFormProps) {
  const [state, formAction] = useFormState(action, initialState);

  useEffect(() => {
    if (!state.ok && state.message && !state.fieldErrors) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Título</Label>
        <Input
          id="title"
          name="title"
          defaultValue={defaultValues?.title}
          required
          minLength={5}
          aria-invalid={Boolean(state.fieldErrors?.title)}
        />
        {state.fieldErrors?.title ? (
          <p className="text-sm text-destructive">{state.fieldErrors.title}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="author">Autor</Label>
        <Input
          id="author"
          name="author"
          defaultValue={defaultValues?.author}
          required
          minLength={3}
          aria-invalid={Boolean(state.fieldErrors?.author)}
        />
        {state.fieldErrors?.author ? (
          <p className="text-sm text-destructive">{state.fieldErrors.author}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Conteúdo</Label>
        <Textarea
          id="content"
          name="content"
          defaultValue={defaultValues?.content}
          required
          minLength={10}
          className="min-h-[260px]"
          aria-invalid={Boolean(state.fieldErrors?.content)}
        />
        {state.fieldErrors?.content ? (
          <p className="text-sm text-destructive">{state.fieldErrors.content}</p>
        ) : null}
      </div>

      {!state.ok && state.message && !state.fieldErrors ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.message}
        </p>
      ) : null}

      <div className="flex justify-end">
        <SubmitButton label={submitLabel} pendingLabel={pendingLabel} />
      </div>
    </form>
  );
}
