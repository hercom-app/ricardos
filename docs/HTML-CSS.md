# HTML, componentes y estilos de la web

La UI es **JSX en React** (no HTML suelto). Next prerenderiza la home a HTML estático; las partes interactivas llevan `"use client"`.

## Mapa de la página (`src/app/page.tsx`)

| Orden | Componente | Elemento raíz | ID / ancla | Rol |
|------|------------|---------------|------------|-----|
| — | `Background` | `<div aria-hidden>` | — | Fondos degradados y blur (decoración) |
| 1 | `Navbar` | `<header>` → `<nav>` | enlaces `#servicios`, `#experiencia`, … | Navegación principal |
| 2 | `Hero` | `<section>` | — | Título H1 y CTAs |
| 3 | `BentoGrid` | `<section id="servicios">` | `#servicios` | Grid de servicios y métricas |
| 4 | `LogoStrip` | `<section>` | — | Logos RHAFIS, AKKODIS, HUAWEI |
| 5 | `ExpertiseTabs` | `<section id="experiencia">` | `#experiencia` | Tabs consultoría / software / TI |
| 6 | `WhyChooseUs` | `<section>` | — | Beneficios en dos columnas |
| 7 | `EditorialMetrics` | `<section>` | — | Métricas editoriales |
| 8 | `Onboarding` | `<section>` | — | Foto + lista de pasos |
| 9 | `SolutionsSection` | `<section id="soluciones">` | `#soluciones` | Tarjetas ERP, AKKODIS, Huawei |
| 10 | `Faq` | `<section id="faq">` | `#faq` | Acordeón de preguntas |
| 11 | `ContactSection` | `<section id="contacto">` | `#contacto` | Formulario |
| 12 | `Footer` | `<footer>` | — | Copyright y enlaces |

Contenedor global: `<div class="relative isolate flex-1 overflow-hidden">` con `<main>` envolviendo las secciones centrales.

## Semántica HTML por sección

### Navbar (`Navbar.tsx`)

- `<header>` + `<nav>` con lista `<ul>` de enlaces.
- Logo: `next/image` (`/logo-mark.png`) + texto “RICARDOS” / “& MAS SAC” en color corporativo `#2562ED`.
- CTA `PillButton` hacia `#contacto`.
- Menú móvil: botón con `aria-expanded` / `aria-label` y panel desplegable.

### Hero (`Hero.tsx`)

- Un `<h1>` con salto de línea responsivo (`<br class="hidden sm:block">`).
- Párrafo introductorio y dos acciones: botón pill primario y enlace secundario con borde.

### Bento (`BentoGrid` + `bento/*`)

- `<section id="servicios">` con contenedor `class="bento"` (definido en CSS global).
- Cada tarjeta usa `<article>` vía `Card.tsx` con atributo `data-area` (`int`, `met`, `tr`, `st`, `ph`, `q`) para posicionar en el grid.
- Tarjetas: integraciones (iconos Lucide), métricas -25% / 98%, foto vertical “Talento”, foto auriculares, tarjeta “calidad” con avatares superpuestos.

### ExpertiseTabs

- Pestañas como botones que cambian panel; panel con imagen `next/image` y texto; video opcional `/video_apps.mp4`.

### Faq

- Lista de `<button>` que expanden respuestas (estado local React).

### Contacto (`ContactSection.tsx`)

- `<form>` con campos: nombres, apellidos, correo, teléfono, empresa, checkboxes `servicios[]`, textarea, checkbox políticas `chk_pp`.
- Clase compartida `fieldClass` para inputs (borde blanco translúcido, focus azul).
- Envío `fetch("/api/contact", { method: "POST", body: FormData })`.

## Sistema de estilos

### 1. Tailwind CSS 4 (`src/app/globals.css`)

```css
@import "tailwindcss";
```

**Tokens** (`@theme inline`) — se usan como clases utilitarias `text-ink`, `bg-pearl`, `bg-card`, etc.:

| Token | Valor | Uso típico |
|-------|-------|------------|
| `--color-ink` | `#14191f` | Texto principal |
| `--color-ink-soft` | `#0f172a` | Texto oscuro alternativo |
| `--color-muted` | `#525866` | Texto secundario |
| `--color-pearl` | `#f1f3f6` | Fondo general |
| `--color-pearl-dark` | `#e9ecef` | Bordes / hovers |
| `--color-card` | `#eceef2` | Fondos de tarjetas bento |
| `--color-lime` | `#c5e58e` | Acentos verdes |
| `--color-pill` | `#1c1f24` | Botones pill oscuros |

**Base:**

- `html { background: var(--color-pearl); }`
- `body { color: var(--color-ink); font-family: var(--font-inter); }`
- En `layout.tsx`, el cuerpo usa **Plus Jakarta Sans** como fuente visible: `font-[family-name:var(--font-jakarta)]`.

### 2. Grid Bento (CSS custom, no Tailwind)

Clase `.bento` con `display: grid` y `grid-template-areas` que cambian en:

- **Móvil** (&lt; 640px): 2 columnas, transcript ancho completo.
- **Tablet** (≥ 640px): transcript a la derecha en dos filas.
- **Desktop** (≥ 1024px): 4 columnas, layout tipo “masonry” del diseño Samfund/Ricardos.

Hijos: `[data-area="int"]`, `met`, `tr`, `st`, `ph`, `q`.

### 3. Utilidades Tailwind en componentes

Patrones repetidos:

- **Ancho de contenido**: `max-w-[1040px] mx-auto px-5` (alineado con navbar).
- **Tipografía hero**: `text-[40px]` → `sm:text-[52px]` → `lg:text-[60px]`, `tracking-[-0.035em]`.
- **Vidrio / tarjetas**: `bg-white/70`, `border-white/80`, `backdrop-blur`, `rounded-2xl`, `shadow-sm`.
- **Botón pill** (`PillButton.tsx`): `rounded-full`, fondo `bg-pill` o variante, alturas `h-11` / `h-9` en navbar.
- **Enlaces nav**: `text-muted` + `hover:bg-white/70 hover:text-ink`.

### 4. Color de marca en navbar

Texto del logo con `style={{ color: "#2562ED" }}` (contraste ~5.2:1 sobre blanco, WCAG AA). Se evitó depender solo de clase arbitraria de Tailwind en dev.

### 5. Background (`Background.tsx`)

Capas absolutas con Tailwind:

- Gradiente vertical `#F4F5F8` → `#E9ECEF`
- Elipses con `blur-[120px]` y opacidades (lavanda `#DCD9F5`, celeste `#D4E6F7`)
- Gradiente inferior blanco semitransparente

`pointer-events-none` y `aria-hidden` para no interferir con lectores de pantalla.

### 6. Iconografía

- **Lucide React** en navbar, hero, servicios, FAQ, etc.
- **`ServiceIcons.tsx`**: Briefcase, Code2, Cloud, Sparkles con colores hex por servicio.

### 7. Imágenes

- **`next/image`** con `sizes` responsivos en bento y tabs.
- Logos en `public/`; fotos de contenido en `src/assets/`.

### 8. Animación y accesibilidad

- `@keyframes fadeIn` en `globals.css` (entrada suave en algunos paneles).
- `@media (prefers-reduced-motion: reduce)` reduce duración de animaciones y transiciones.

## API y formulario (sin PHP)

El navegador habla solo con **`/api/contact`**. El servidor reenvía a Web3Forms con JSON (`WEB3FORMS_ACCESS_KEY`). No hay `contacto_guardar.php` ni MySQL en este proyecto.

## Archivos de referencia rápida

| Archivo | Contenido de estilos / estructura |
|---------|-----------------------------------|
| `src/app/globals.css` | Tokens, bento, reduced motion |
| `src/app/layout.tsx` | Fuentes y `<body>` |
| `src/components/PillButton.tsx` | Estilos de CTA |
| `src/components/bento/Card.tsx` | Contenedor article del grid |
| `src/components/ContactSection.tsx` | `fieldClass` y layout del formulario |