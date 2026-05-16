# Tech Challenge — Blog Educacional (Frontend)

Interface gráfica do blog educacional do Tech Challenge FIAP — Fase 3. Frontend em **Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui** consumindo a API NestJS do projeto `tech-challenge-blog-api`.

> Atende todos os requisitos funcionais do desafio: listagem com busca, leitura, criação, edição, administração e autenticação para professores.

---

## Stack

| Camada                  | Tecnologia                                                     |
| ----------------------- | -------------------------------------------------------------- |
| Framework               | Next.js 14 (App Router, Server Components, Server Actions)     |
| Linguagem               | TypeScript 5                                                   |
| Estilização             | Tailwind CSS 3 + shadcn/ui (Radix UI)                          |
| Formulários & validação | React `useFormState` + Zod                                     |
| Autenticação            | JWT em cookie httpOnly + middleware do Next                    |
| HTTP                    | `fetch` nativo com wrapper tipado server-side                  |
| Notificações            | sonner                                                         |
| Container               | Dockerfile multi-stage (Node 20 alpine) + `output: standalone` |
| CI/CD                   | GitHub Actions (lint + type-check + build + docker build)      |

---

## Estrutura de pastas

```
src/
├── app/
│   ├── actions/              # Server Actions (auth, posts)
│   ├── admin/                # Painel administrativo (protegido)
│   ├── login/                # Página de login
│   ├── posts/
│   │   ├── [id]/             # Leitura + edição
│   │   └── new/              # Criação
│   ├── error.tsx             # Boundary global
│   ├── not-found.tsx         # 404
│   ├── layout.tsx
│   ├── globals.css
│   └── page.tsx              # Lista pública + busca
├── components/
│   ├── auth/                 # LoginForm
│   ├── layout/               # Header, Footer, UserMenu
│   ├── posts/                # PostCard, PostForm, SearchBar, DeletePostButton
│   └── ui/                   # shadcn/ui (Button, Input, Dialog…)
├── lib/
│   ├── api/                  # http wrapper + funções por recurso
│   ├── auth/                 # session helpers (cookies, JWT)
│   ├── env.ts                # acesso seguro a env vars
│   └── utils.ts              # cn(), formatDate(), truncate()
├── types/                    # Post, User, ApiError, JwtPayload…
└── middleware.ts             # Protege /admin, /posts/new, /posts/:id/edit
```

---

## Requisitos atendidos (PDF)

| #                            | Requisito                                                      | Onde fica                                                       |
| ---------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------- |
| 1                            | Página principal com lista + busca                             | `src/app/page.tsx` + `components/posts/search-bar.tsx`          |
| 2                            | Página de leitura                                              | `src/app/posts/[id]/page.tsx`                                   |
| 3                            | Criação de post (professores)                                  | `src/app/posts/new/page.tsx` + `actions/posts.ts`               |
| 4                            | Edição de post (professores)                                   | `src/app/posts/[id]/edit/page.tsx`                              |
| 5                            | Página administrativa                                          | `src/app/admin/page.tsx`                                        |
| 6                            | Autenticação e autorização                                     | `src/middleware.ts` + `lib/auth/session.ts` + `actions/auth.ts` |
| Estilização & responsividade | Tailwind + shadcn/ui em todas as páginas                       | —                                                               |
| Integração com backend       | `src/lib/api/*`                                                | —                                                               |
| Estado                       | Context API substituído por Server Components + Server Actions | —                                                               |

> **Comentários** (opcional no PDF) ficaram fora de escopo porque a API atual não expõe rotas de comentários.

---

## Setup local

### Pré-requisitos

- Node.js 20+
- npm 10+
- Backend `tech-challenge-blog-api` rodando em `http://localhost:3000`

### Passos

```bash
# 1. Instalar dependências
npm install

# 2. Copiar variáveis de ambiente
cp .env.example .env.local
#    e ajuste API_URL / JWT_SECRET de acordo com seu backend.

# 3. Subir em modo dev (porta 3001 para não conflitar com o backend em :3000)
npm run dev
```

A aplicação fica em `http://localhost:3001`.

### Scripts

| Comando              | O que faz                                     |
| -------------------- | --------------------------------------------- |
| `npm run dev`        | Servidor de desenvolvimento (Next em `:3001`) |
| `npm run build`      | Build de produção (gera `.next/standalone`)   |
| `npm run start`      | Roda o build de produção                      |
| `npm run lint`       | ESLint                                        |
| `npm run type-check` | TypeScript em modo `--noEmit`                 |

### Variáveis de ambiente

| Nome                  | Obrigatória | Descrição                                                                              |
| --------------------- | ----------- | -------------------------------------------------------------------------------------- |
| `API_URL`             | sim         | URL do backend usada pelo Next no server-side.                                         |
| `NEXT_PUBLIC_API_URL` | sim         | Mesma URL, exposta ao client (links, mensagens).                                       |
| `JWT_SECRET`          | sim         | Deve casar com o `JWT_SECRET` do backend — usado pelo middleware para validar o token. |
| `AUTH_COOKIE_NAME`    | não         | Nome do cookie httpOnly (default `blog_session`).                                      |

---

## Arquitetura

### Renderização

- **Páginas públicas** (`/`, `/posts/:id`) usam React Server Components e fazem `fetch` direto no servidor com `revalidate` curto + cache tags (`posts`, `post:<id>`). Após criar/editar/excluir, as Server Actions chamam `revalidateTag("posts")` para invalidar a listagem.
- **Páginas autenticadas** (`/admin`, `/posts/new`, `/posts/:id/edit`) são `dynamic = "force-dynamic"` para sempre refletir o estado mais recente.
- **Interações** (login, formulários de post, exclusão) são **Server Actions**, com feedback no client via `useFormState` + `useFormStatus` + `sonner`.

### Camada de API (`src/lib/api`)

Toda chamada à API ocorre **server-side** através de `http<T>()`:

- Lê `API_URL` da env;
- Anexa `Authorization: Bearer <jwt>` quando `auth: true` (token vindo do cookie httpOnly);
- Faz parse robusto de erros (`message: string | string[]` do NestJS) e lança `ApiError` com status e payload.

### Autenticação

1. Usuário envia credenciais via `loginAction` (Server Action).
2. Backend devolve `{ access_token }`.
3. O token é gravado em **cookie httpOnly + SameSite=Lax + Secure (em produção)** com `maxAge = 8h`.
4. `middleware.ts` (Edge runtime) intercepta `/admin`, `/posts/new`, `/posts/:id/edit`, valida a assinatura com `jose.jwtVerify` usando o mesmo `JWT_SECRET` do backend e bloqueia quem não é `PROFESSOR`.
5. Em Server Components, `getSessionUser()` decodifica o token só para enriquecer a UI (mostrar e-mail, esconder botões).

### Por que NÃO usar Context/Redux

A maior parte do estado é leitura de dados do servidor — o App Router resolve isso nativamente com RSC + cache tags. Mantemos `useTransition`/`useFormState` apenas nos pontos onde o client precisa reagir a uma ação.

---

## Docker

```bash
# Build da imagem
docker build -t tech-challenge-blog-frontend .

# Rodar (assumindo backend exposto em http://localhost:3000)
docker run --rm -p 3001:3001 \
  -e API_URL=http://host.docker.internal:3000 \
  -e NEXT_PUBLIC_API_URL=http://localhost:3000 \
  -e JWT_SECRET=d3f4lt_s3cr3t \
  tech-challenge-blog-frontend
```

### docker compose

```bash
docker compose up --build
```

O `docker-compose.yml` já roteia o frontend para `host.docker.internal:3000` (host) e expõe a porta `3001`. Se você subir o backend na mesma rede Compose com o nome `api`, ajuste `API_URL` para `http://api:3000`.

---

## CI/CD

Workflow em `.github/workflows/ci.yml` executa em push/PR para `main`:

1. `lint`
2. `type-check`
3. `build` (Next.js)
4. **Job paralelo:** `docker build` com cache do GitHub Actions

Para publicar a imagem em um registry basta adicionar credenciais e mudar `push: false` → `push: true`.

---

## Guia de uso

### Aluno (público)

- Acessar `/` → vê todos os posts ordenados por data.
- Usar a busca → chama `GET /posts/search?q=<termo>` no backend.
- Clicar em um post → leitura completa em `/posts/:id`.

### Professor

- Acessar `/login`, autenticar com credenciais válidas (`role === 'PROFESSOR'`).
- O header mostra atalhos para “Administração” e “Novo post”, além do menu de usuário no canto direito.
- Em `/admin` é possível editar (ícone de lápis) e excluir (ícone de lixeira → confirmação).
- A criação/edição valida no client (HTML constraints) e no server (Zod + erros mapeados por campo).

### Cadastrar um professor (uma vez)

Como o backend não tem UI de cadastro embarcada no frontend, dispare manualmente:

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Professora Demo",
    "email": "prof@fiap.com.br",
    "password": "senha123",
    "role": "PROFESSOR"
  }'
```
