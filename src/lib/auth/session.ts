import "server-only";

import { cookies } from "next/headers";
import { jwtVerify, decodeJwt, type JWTPayload } from "jose";

import { env } from "@/lib/env";
import type { JwtPayload, SessionUser } from "@/types";

const AUTH_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  // 8 horas, alinhado a um turno de aula. O backend é a verdade — esta expiração
  // só evita manter cookie inválido por muito tempo.
  maxAge: 60 * 60 * 8,
};

/** Persiste o JWT em cookie httpOnly (Server Action / Route Handler only). */
export function setSessionCookie(token: string) {
  cookies().set(env.cookieName(), token, AUTH_COOKIE_OPTIONS);
}

export function clearSessionCookie() {
  cookies().delete(env.cookieName());
}

/** Lê o cookie e retorna o token bruto. */
export function getSessionToken(): string | undefined {
  return cookies().get(env.cookieName())?.value;
}

/**
 * Decodifica o JWT e devolve o usuário corrente. Não valida assinatura aqui —
 * o backend é a fonte de verdade. Útil para Server Components que precisam
 * exibir o nome do usuário ou esconder ações com base no papel.
 */
export function getSessionUser(): SessionUser | null {
  const token = getSessionToken();
  if (!token) return null;

  try {
    const payload = decodeJwt(token) as JwtPayload & JWTPayload;
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      return null;
    }
    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return null;
  }
}

export function isProfessor(user: SessionUser | null): boolean {
  return user?.role === "PROFESSOR";
}

/**
 * Verifica a assinatura do JWT usando o mesmo segredo do backend.
 * Reservado para o middleware (Edge runtime) — não usar em RSC, prefira getSessionUser.
 */
export async function verifyToken(
  token: string,
): Promise<(JwtPayload & JWTPayload) | null> {
  try {
    const secret = new TextEncoder().encode(env.jwtSecret());
    const { payload } = await jwtVerify(token, secret);
    return payload as JwtPayload & JWTPayload;
  } catch {
    return null;
  }
}
