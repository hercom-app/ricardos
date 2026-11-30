# Estructura del proyecto Next.js (Ricardos y Más)

Stack: **Next.js 16** (App Router), **React 19**, **Tailwind CSS 4**, **lucide-react**.

## Comandos

| Comando | Uso |
|--------|-----|
| `npm run dev` | Servidor local (por defecto puerto 3000) |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build |
| `npm run lint` | ESLint |

## Árbol de carpetas (lo importante)

```
RICARDOS/
├── public/              # Archivos estáticos con URL absoluta (/logo-mark.png)
├── src/
│   ├── app/             # Rutas y layout (App Router)
│   │   ├── layout.tsx   # HTML <html>/<body>, fuentes, metadata SEO
│   │   ├── page.tsx     # Página de inicio "/"
│   │   ├── globals.css  # Tailwind + tokens de color + grid .bento
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts   # POST /api/contact (SMTP nodemailer)
│   ├── assets/          # Imágenes importadas en componentes (@/assets/...)
│   └── components/      # UI por secciones
│       ├── bento/       # Grid de tarjetas del hero
│       └── icons/       # Iconos de servicios (Lucide)
├── docs/                # Documentación del proyecto
├── next.config.ts
├── package.json
├── tsconfig.json        # alias "@/*" → "./src/*"
└── .env.example         # SMTP (sin contraseña)
```

### `src/app/` — App Router

- `layout.tsx`: envuelve todas las páginas. Carga **Inter** y **Plus Jakarta Sans** (`next/font`), define `metadata` (título y descripción) y aplica `globals.css`.
- `page.tsx`: composición de la landing; no usa rutas extra (todo es una sola página con anclas `#servicios`, `#contacto`, etc.).
- `api/contact/route.ts`: endpoint serverless compatible con Vercel; recibe `FormData` del formulario y envía dos correos vía SMTP (`ventas@ricardosymas.com`).

### `public/`

Todo lo que está aquí se sirve tal cual desde la raíz del dominio:

- Logos de aliados y marca (`logo-mark.png`, `logov4.png`, `logo_rhafis.png`, `logo_akkodis.png`)
- `video_apps.mp4` (demo en pestañas de experiencia)

### `src/assets/`

Imágenes que **importa** el bundler (optimización `next/image`, hashes en build):

- Retratos del bento (`transcript-portrait.jpg`, `headphones-portrait.jpg`)
- Fotos de pestañas (`tab-consultoria.jpg`, etc.) y `benefits.jpg`
- Avatares del bento (`avatar-1.jpg` … `avatar-4.jpg`)

### `src/components/`

Cada archivo es una sección o pieza reutilizable. La home los ordena así:

1. `Background` — decoración (no interactiva)
2. `Navbar` — cabecera y menú móvil (`"use client"`)
3. `Hero` — título principal
4. `BentoGrid` + tarjetas en `bento/` — bloque `#servicios`
5. `LogoStrip` — aliados
6. `ExpertiseTabs` — `#experiencia`
7. `WhyChooseUs`, `EditorialMetrics`, `Onboarding`
8. `SolutionsSection` — `#soluciones`
9. `Faq` — `#faq`
10. `ContactSection` — `#contacto` + POST a `/api/contact`
11. `Footer`

`ImpactSection.tsx` y `icons/BrandIcons.tsx` quedaron del primer clon Samfund; la página actual no los importa.

## Despliegue (Vercel)

1. Conectar el repositorio; **Root Directory** = `.` (raíz del repo).
2. Variables SMTP: ver [FORMULARIO-CORREO.md](./FORMULARIO-CORREO.md). Ya están en Vercel (Production y Preview).
3. Dominio: ver [Dominio cPanel → Vercel](./DOMINIO-VERCEL.md) (registros A/CNAME, correo y caché DNS).

## Qué se eliminó del sitio anterior

- PHP (`contacto_guardar.php`, `db.php`, etc.)
- HTML estático (`index.html`, `apps.html`)
- Carpetas `img/`, `js/`, `video/` del XAMPP (los assets necesarios están en `public/` y `src/assets/`)