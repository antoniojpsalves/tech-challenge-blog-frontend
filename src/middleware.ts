import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

const PROTECTED_PATTERNS: RegExp[] = [
  /^\/admin(\/.*)?$/,
  /^\/posts\/new$/,
  /^\/posts\/[^/]+\/edit$/,
];

const COOKIE_NAME = process.env.AUTH_COOKIE_NAME || "blog_session";
const SECRET = process.env.JWT_SECRET || "d3f4lt_s3cr3t";

function isProtected(pathname: string) {
  return PROTECTED_PATTERNS.some((re) => re.test(pathname));
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!isProtected(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) {
    return redirectToLogin(request, pathname + search);
  }

  try {
    const secret = new TextEncoder().encode(SECRET);
    const { payload } = await jwtVerify(token, secret);

    if (payload.role !== "PROFESSOR") {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.searchParams.set("forbidden", "1");
      return NextResponse.redirect(url);
    }

    return NextResponse.next();
  } catch {
    return redirectToLogin(request, pathname + search);
  }
}

function redirectToLogin(request: NextRequest, next: string) {
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  url.searchParams.set("next", next);
  const response = NextResponse.redirect(url);
  response.cookies.delete(COOKIE_NAME);
  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/posts/new", "/posts/:id/edit"],
};
