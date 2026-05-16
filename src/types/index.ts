export type Role = "PROFESSOR" | "ALUNO";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponse {
  access_token: string;
}

/** Payload decodificado do JWT emitido pelo backend. */
export interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
  iat?: number;
  exp?: number;
}

/** Representação leve do usuário guardada na sessão do front. */
export interface SessionUser {
  id: string;
  email: string;
  role: Role;
}

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}
