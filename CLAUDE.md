# CLAUDE.md · jclorente.dev

Portfolio personal. Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4, desplegado en Vercel.
Gestor de paquetes: **pnpm**. El usuario escribe en español: responde en español.

## Comandos

```bash
pnpm dev               # http://localhost:3000
pnpm build             # compilación de producción (genera todas las páginas estáticas)
pnpm lint
npx tsc --noEmit       # tipos (si faltan los de rutas: npx next typegen)
```

Antes de dar un cambio por terminado: `tsc`, `lint`, `build` y revisarlo en el navegador (PC y móvil, claro y
oscuro, español e inglés).

## Reglas

- No hacer commit, push ni desplegar sin permiso explícito. Trabajar en una rama, nunca en `main`.
- Textos: frases con hechos (qué se hizo, con qué, para qué), sin eslóganes ni adjetivos vacíos, y sin inventar
  datos. Todo texto visible va en los dos idiomas.
- No publicar contenido con derechos de terceros ni fotos de personas reales en las capturas.

## Arquitectura

- **Idiomas.** Todas las rutas cuelgan de `app/[lang]/` (`es` | `en`, en `lib/i18n.ts`).
  - El español va sin prefijo y el inglés con `/en`. `proxy.ts` (el middleware de Next 16) reescribe por dentro
    `/x` a `/es/x` y redirige `/es/x` a `/x` con un 308.
  - Enlaces internos: siempre con `localePath(lang, "/ruta")`.
  - `dynamicParams = false` y `generateStaticParams` en las páginas: todo se genera en estático.
  - `app/[lang]/[...missing]` lanza `notFound()` para que la 404 también salga traducida.
- **Textos.** No hay librería de i18n.
  - Lo de la interfaz está en `data/ui.ts` (`getDictionary(lang)`; el tipo `Dictionary` sale del objeto `es`,
    así que añadir una clave en `es` obliga a añadirla en `en`).
  - El contenido está en `data/*.ts` con el tipo `L<T> = Record<Lang, T>`: `profile`, `about`, `experience` y
    `projects`. Cada uno tiene una función que devuelve la versión ya traducida (`getProjects(lang)`, etc.).
- **Metadatos.** `lib/metadata.ts` → `pageMetadata(lang, path, {title, description})`: canonical, hreflang
  es/en/x-default y Open Graph. Imagen para compartir: `public/og/cover.png`.
- **Tema claro/oscuro.**
  - Colores semánticos en `app/globals.css` (`--bg`, `--surface`, `--fg`, `--body`, `--muted`, `--line`,
    `--accent`…), cambiados con `[data-theme]` y expuestos a Tailwind con `@theme inline`
    (`bg-surface`, `text-muted`…). No usar colores slate/sky sueltos.
  - `dark:` sigue a `data-theme` (`@custom-variant dark`).
  - Todo el tema vive en el script en línea de `app/[lang]/layout.tsx`: pone `data-theme` antes de pintar
    (elección guardada en `localStorage.theme` o, si no hay, la del sistema), atiende el clic de los botones
    `[data-theme-toggle]` por delegación y vuelve a poner el atributo si React repinta `<html>` (pasa al cambiar
    de idioma). `ThemeToggle` es un botón sin lógica de React; el icono se elige con CSS.
- **Proyectos** (`data/projects.ts`, tipos en `types/project.ts`).
  - Campos opcionales para casos prácticos: `sections` (apartados en markdown), `diagram` (componente en
    `components/projects/diagrams/`), `video` (mp4 H.264 en bucle), `images` + `captions` (pies de foto),
    `imagesDark` (versión oscura de cada imagen; se elige con CSS), `imageShape: "phone"` (capturas de móvil),
    `status`, `private` + `privateNote`, `hidden` (lo oculta sin borrarlo), `videos` (varios vídeos con pie),
    `galleries` (varias galerías con título; forma `wide`, `phone` o `tall`) y `prompts` (prompts usados con IA,
    plegados y tal cual se escribieron). Los apartados admiten tablas (remark-gfm) e imágenes.
  - Orden: `getProjects` ordena por año (de más reciente a más antiguo) y desempata con el orden del array.
  - La portada enseña los 4 primeros con `featured: true`. Las categorías están en `data/projectCategories.ts`.
  - Imágenes en `public/images/projects/<slug>/`, en webp (las de pixel art, sin pérdida).
- **Portada** (`app/[lang]/page.tsx`): `HeroSection` → `ExperienceSnapshot` («Lo que aporto») →
  `SelectedProjects` → `AIWorkflowSection` (ancla `#como-trabajo-con-ia`, enlazada desde el héroe).
- **Redirecciones** en `next.config.ts` (por ejemplo `/projects/bomberman` → `/projects/fuse-maze`).
  `allowedDevOrigins` deja abrir `pnpm dev` por el nombre del equipo en la red local.

## Trampas conocidas

- **Next 16 bloquea en desarrollo los recursos de `/_next` si entras por otro nombre que no sea `localhost`.**
  La página no se hidrata (no responden los botones, no aparecen las secciones animadas) aunque los enlaces
  funcionen. Se arregla con `allowedDevOrigins` en `next.config.ts`.
- **React no escribe el atributo `muted` de `<video>` en el HTML**, y sin él el navegador bloquea el autoplay:
  `ProjectVideo` silencia y arranca el vídeo desde un efecto (y no lo arranca con `prefers-reduced-motion`).
- En desarrollo, la 404 muestra el aviso «Encountered a script tag» por el script del tema. En producción no sale.
- El cambio de idioma (`LanguageSwitcher`) usa `<a>`, no `<Link>`: cada idioma tiene su propio layout raíz y, con
  `<Link>`, React pintaba ese layout en el cliente y avisaba del mismo «Encountered a script tag».
- Los carruseles (proyectos y galerías) comparten `components/ui/useCarousel.ts` y `CarouselDots`.
- Tras añadir un proyecto, `pnpm dev` puede dar 404 la primera vez en su ruta (lista de parámetros en caché).
- El logo (`public/brand/logo.png`) trae fondo oscuro propio: no ponerle relleno solo en un tema, o la barra
  cambia de alto al cambiar de tema.
- Las secciones con `AnimatedSection` (framer-motion) empiezan invisibles: si la página no hidrata, no se ven.
