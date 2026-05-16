import "server-only";

import { cookies } from "next/headers";

import { ApiError } from "@/types";
import { env } from "@/lib/env";

type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

interface RequestOptions {
  method?: HttpMethod;
  body?: unknown;
  /** Quando true, envia Authorization: Bearer ... pegando o token do cookie. */
  auth?: boolean;
  /** Configurações específicas de cache do fetch do Next. */
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
  /** Sobrescreve headers adicionais. */
  headers?: Record<string, string>;
}

/**
 * Wrapper central de chamadas HTTP. Executa SEMPRE no servidor (Server Components,
 * Route Handlers, Server Actions) — não exponha esta função para o client.
 */
export async function http<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const {
    method = "GET",
    body,
    auth = false,
    cache,
    next,
    headers: customHeaders,
  } = options;

  const url = `${env.apiUrl().replace(/\/$/, "")}${path}`;
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(body ? { "Content-Type": "application/json" } : {}),
    ...customHeaders,
  };

  if (auth) {
    const token = cookies().get(env.cookieName())?.value;
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache,
    next,
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  const data = text ? safeParse(text) : null;

  if (!response.ok) {
    const message =
      (data && typeof data === "object" && "message" in data
        ? extractMessage((data as { message: unknown }).message)
        : null) ?? `Erro ${response.status} ao chamar ${path}`;
    throw new ApiError(message, response.status, data);
  }

  return data as T;
}

function safeParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function extractMessage(value: unknown): string | null {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.length > 0) {
    return value.map((v) => (typeof v === "string" ? v : "")).join(", ");
  }
  return null;
}
