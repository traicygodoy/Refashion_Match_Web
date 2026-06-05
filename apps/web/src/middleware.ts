import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Auth é gerenciado client-side via Zustand Auth Store.
// O middleware não tem acesso ao localStorage — proteção de rotas
// é feita nos layouts de grupo (app)/(app)/layout.tsx e (app)/(admin)/layout.tsx.
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp)$).*)',
  ],
};
