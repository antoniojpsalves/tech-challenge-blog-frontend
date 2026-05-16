/**
 * Helpers para acessar variáveis de ambiente com checagem em tempo de uso.
 * Mantemos o acesso centralizado para facilitar testes e mensagens de erro consistentes.
 */

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
  }
  return value;
}

export const env = {
  /** URL base usada pelo Next.js (server side) para falar com o backend. */
  apiUrl: () =>
    required(
      "API_URL",
      process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL,
    ),

  /** Nome do cookie httpOnly que guarda o JWT. */
  cookieName: () => process.env.AUTH_COOKIE_NAME || "blog_session",

  /** Segredo do JWT — espelho do backend; usado apenas para validar exp/decodificar. */
  jwtSecret: () => required("JWT_SECRET", process.env.JWT_SECRET),
};
