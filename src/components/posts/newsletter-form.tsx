"use client";

export function NewsletterForm() {
  return (
    <form
      className="flex w-full max-w-md flex-col gap-3"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="flex overflow-hidden rounded-2xl border border-lu-outline-variant/30 bg-lu-surface">
        <input
          type="email"
          placeholder="seu@email.com"
          className="flex-1 bg-transparent px-4 py-3 text-sm text-lu-on-surface placeholder:text-lu-on-surface-variant/50 focus:outline-none"
        />
        <button
          type="submit"
          className="btn-brand m-1.5 rounded-xl px-5 py-2.5 text-sm font-bold"
        >
          Assinar
        </button>
      </div>
      <p className="text-center text-xs text-lu-on-surface-variant/50">
        Ao assinar, você concorda com nossos termos de privacidade.
      </p>
    </form>
  );
}
