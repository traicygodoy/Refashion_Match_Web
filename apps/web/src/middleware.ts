import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_PATHS = ['/', '/login', '/register'];
const ADMIN_PATHS = ['/admin'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isPublicPath = PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  const isAdminPath = ADMIN_PATHS.some((path) => pathname.startsWith(path));

  // Verificação de sessão via cookie de refresh token
  // O access token não está acessível no middleware (fica em memória no cliente)
  // O refresh token httpOnly indica que o usuário tem uma sessão ativa
  const hasSession = request.cookies.has('refreshToken');

  if (!isPublicPath && !hasSession) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if ((pathname === '/login' || pathname === '/register') && hasSession) {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  // Verificação de admin é feita no layout do grupo (app)/(admin)
  // O middleware não tem acesso ao role — isso é feito via API call no servidor

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp)$).*)',
  ],
};
