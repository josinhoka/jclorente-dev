import { NextResponse, type NextRequest } from "next/server";

// Español sin prefijo e inglés en /en:
//  - /en y /en/… pasan tal cual;
//  - /es/… redirige a la ruta sin prefijo (una sola dirección por página);
//  - el resto se reescribe por dentro a /es/… (la barra de direcciones no cambia).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return;

  if (pathname === "/es" || pathname.startsWith("/es/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/es${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Fuera: internos de Next, la API, los iconos generados y cualquier archivo con extensión (imágenes, og…).
  matcher: ["/((?!_next|api|icon|apple-icon|favicon|.*\\.[\\w]+$).*)"],
};
