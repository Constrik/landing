# constrik.com — landing

Sitio público de marketing de Constrik. Next.js 16 (App Router), generado de
forma estática.

## Stack

- Next.js 16 + React 19 + TypeScript 5
- Tailwind CSS 4 (configuración en CSS, sin `tailwind.config.ts`)
- Geist y Geist Mono vía `next/font`
- Google Tag Manager con Consent Mode v2 (consentimiento denegado por defecto)

## Estructura

```
landing/
├── public/
│   ├── assets/            # logos e icono
│   ├── img/producto/      # capturas de producto (WebP a 800 y 1500 px)
│   └── video/             # vídeo de demo del hero + su portada
└── src/
    ├── app/
    │   ├── page.tsx       # home
    │   ├── [slug]/        # una página por producto (SSG)
    │   ├── editor-bc3/    # editor de BC3 gratis (lleva al registro de la app)
    │   ├── prueba/        # solo la confirmación de la antigua prueba por email
    │   ├── aviso-legal/ · privacidad/ · cookies/ · politica-sistema-gestion/
    │   ├── layout.tsx     # metadatos, JSON-LD, GTM, banner de cookies
    │   ├── sitemap.ts · robots.ts
    │   └── globals.css
    ├── components/        # secciones de la home y de las páginas de producto
    └── lib/
        ├── products.ts    # catálogo de productos: fuente única de verdad
        └── tweaks.ts      # URL de la demo, mostrar/ocultar precio y login
```

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:3000
```

Antes de subir, comprobar el build de producción (detecta errores que el modo
desarrollo no enseña):

```bash
npm run build
npm run start -- -p 3100
```

## Despliegue

Vercel. Cada `git push` a `main` publica en **constrik.com**; no hay paso
manual. El DNS del dominio está en Route 53 (AWS) y apunta a Vercel. La app
(`app.constrik.com`) y la API (`api.constrik.com`) viven en AWS y no dependen
de este repo.

## Modificar el contenido

- **Textos de la home**: cada sección es un componente en `src/components/`
  (`Hero`, `Pillars`, `Products`, `Personas`, `Pricing`, `ClosingCta`).
- **Productos** (nombre, textos, características, preguntas frecuentes,
  capturas): `src/lib/products.ts`. Añadir una entrada crea su página, su
  URL en el sitemap y su enlace en el pie.
- **URL de «Pedir una demo»** y mostrar/ocultar precio: `src/lib/tweaks.ts`.
- **Precio**: `src/components/Pricing.tsx` (sin cifras; tampoco en el JSON-LD).
- **Clientes e inversor**: `src/components/Trust.tsx`.
- **Imagen al compartir enlaces**: `public/assets/og-constrik.png` (1200×630).
- **Datos legales de la sociedad**: `Footer.tsx`, `aviso-legal/`,
  `privacidad/`, `cookies/` y el JSON-LD de `layout.tsx`.

## Capturas de producto

Se guardan ya optimizadas, en dos tamaños, y se sirven como estáticos (no
pasan por el optimizador de imágenes de Next):

```
public/img/producto/<nombre>-800.webp
public/img/producto/<nombre>-1500.webp
```

En `products.ts` se referencia la ruta **sin extensión**
(`/img/producto/<nombre>`). Al sustituir una captura, **cambiar el nombre del
fichero**: los navegadores y la CDN cachean por URL.

Las capturas no deben mostrar datos de clientes: usar el estudio de ejemplo de
la app y recortar la barra lateral y el nombre del estudio.

## Vídeo del hero

`public/video/demo-constrik.mp4` (1280×600, H.264 + AAC) con portada
`demo-constrik-poster.webp`. Se reproduce con clic y con sonido
(`preload="none"`: no se descarga hasta que el visitante pulsa). Está alojado
aquí a propósito: un vídeo incrustado de YouTube o Vimeo añade cookies de
terceros y habría que condicionarlo al banner de consentimiento. Si cambia la
duración, actualizar el texto del botón en `src/components/HeroVideo.tsx`.
