import "server-only";

import { http } from "@/lib/api/http";
import type { LoginResponse } from "@/types";

export interface LoginInput {
  email: string;
  password: string;
}

export async function loginRequest(input: LoginInput): Promise<LoginResponse> {
  return await http<LoginResponse>("/auth/login", {
    method: "POST",
    body: input,
    cache: "no-store",
  });
}
