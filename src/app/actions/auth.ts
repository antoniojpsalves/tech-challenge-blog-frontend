"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { loginRequest } from "@/lib/api/auth";
import { clearSessionCookie, setSessionCookie } from "@/lib/auth/session";
import { ApiError } from "@/types";

const LoginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
  next: z.string().nullish(),
});

export interface LoginActionState {
  ok: boolean;
  message?: string;
}

export async function loginAction(
  _prev: LoginActionState | undefined,
  formData: FormData,
): Promise<LoginActionState> {
  const parsed = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Dados inválidos.",
    };
  }

  try {
    const { access_token } = await loginRequest({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    setSessionCookie(access_token);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return { ok: false, message: "E-mail ou senha inválidos." };
    }
    return {
      ok: false,
      message:
        error instanceof Error ? error.message : "Não foi possível autenticar.",
    };
  }

  redirect(
    parsed.data.next && parsed.data.next.startsWith("/")
      ? parsed.data.next
      : "/admin",
  );
}

export async function logoutAction() {
  clearSessionCookie();
  redirect("/");
}
