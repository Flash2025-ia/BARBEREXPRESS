import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Solo aplicar a rutas administrativas
  if (request.nextUrl.pathname.startsWith('/admin/dashboard')) {
    // Por ahora solo redirigir si no hay token (implementación básica)
    // En el futuro aquí se implementará la verificación real del token
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
