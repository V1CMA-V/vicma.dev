# vicma.dev

Portafolio personal de Victor, desarrollador frontend en Puebla, México. Landing bilingüe (español / inglés) con casos de estudio, generada como sitio estático.

**Sitio:** [vicma.dev](https://vicma.dev)

## Stack

- [Astro 7](https://astro.build): sitio estático, componentes `.astro` y colecciones de contenido en MDX
- [Tailwind CSS 4](https://tailwindcss.com) con tokens de diseño propios
- TypeScript en modo estricto
- [simple-icons](https://simpleicons.org) para los logos de tecnologías
- IBM Plex Sans / IBM Plex Mono vía la API de fuentes de Astro

Sin frameworks de UI en el cliente: las interacciones son CSS y scripts pequeños en TypeScript.

## Características

- **Bilingüe:** español en `/` y inglés en `/en/`, con `hreflang` por página y selector de idioma que lleva a la traducción de la página actual.
- **Tema claro y oscuro:** respeta la preferencia del sistema, se aplica antes del primer pintado y cambia con una transición circular (View Transitions API).
- **Animaciones con propósito:** titular que se escribe solo, contadores, línea de tiempo con scroll, revelado por líneas, carrusel de logos y testimonios con fundido cruzado. Todas respetan `prefers-reduced-motion`.
- **Accesible:** HTML semántico, navegación por teclado, enlace "Saltar al contenido", foco visible y contenido completo sin JavaScript.
- **SEO:** sitemap, URLs canónicas, `hreflang`, Open Graph y datos estructurados `FAQPage`.
- **Casos de estudio en MDX:** una página por proyecto en `/proyectos/<slug>` y `/en/projects/<slug>`.
- **Formulario de contacto** con confirmación animada, conectado a un servicio externo (Formspree, Web3Forms…), y aviso de privacidad conforme a la LFPDPPP.

## Desarrollo

Requisitos: Node.js ≥ 22.23 y [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev        # servidor local en http://localhost:4321
```

| Comando        | Acción                                              |
| :------------- | :-------------------------------------------------- |
| `pnpm dev`     | Servidor de desarrollo                              |
| `pnpm check`   | Verificación de tipos (TypeScript y `.astro`)       |
| `pnpm build`   | Build de producción en `dist/`                      |
| `pnpm preview` | Sirve el build localmente                           |

> Si agregas o cambias `src/content.config.ts`, reinicia el servidor de desarrollo para que registre las colecciones y sus rutas.

### Variables de entorno

Copia `.env.example` a `.env`:

| Variable               | Descripción                                                                 |
| :--------------------- | :-------------------------------------------------------------------------- |
| `PUBLIC_FORM_ENDPOINT` | URL del servicio que recibe el formulario. Si está vacía, el formulario abre el cliente de correo (`mailto:`). |

## Estructura

```text
src/
├── components/        # Secciones de la landing, header, footer, mockups…
├── content/projects/  # Casos de estudio en MDX: es/<slug>.mdx y en/<slug>.mdx
├── layouts/           # Layout base (meta, SEO, tema, header y footer)
├── pages/             # Rutas: /, /en/, /proyectos/[slug], /privacidad, 404…
├── styles/global.css  # Tokens de diseño y estilos base
├── content.config.ts  # Esquema de la colección de proyectos
├── i18n.ts            # Idioma de la página y helper de traducción
├── projects.ts        # Consultas y rutas de los casos de estudio
└── site.ts            # Datos personales, redes y navegación
```

## Contenido

- **Textos:** viven en cada componente, en ambos idiomas, con `t({ es: '…', en: '…' })`. No hay diccionarios de traducción.
- **Datos de contacto y redes:** `src/site.ts`.
- **Proyectos:**
  - El resumen de la landing está en `src/components/Projects.astro`.
  - El caso completo está en `src/content/projects/{es,en}/<slug>.mdx`. Las dos traducciones comparten el campo `key`, y el `slug` del resumen debe coincidir con el nombre del archivo.
- **Imágenes:** en `public/projects/` y `public/about/`. Para web, una captura de página completa (`image`); para apps, varias capturas (`screens`).

## Diseño

Los tokens del sistema de diseño vicma (colores, tipografía, radios y espaciado) están en `src/styles/global.css` y se usan como utilidades de Tailwind: `bg-surface`, `text-ink`, `text-amber-text`, `text-h1`, `rounded-md`, etc. El modo oscuro redefine las mismas variables bajo `[data-theme='dark']`.

## Licencia

© Victor. Todos los derechos reservados. El código puede consultarse como referencia; el contenido, la marca vicma y las imágenes no pueden reutilizarse sin permiso.
