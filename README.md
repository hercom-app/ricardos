# Ricardos y Más — sitio web

Landing corporativa en **Next.js 16** + **Tailwind 4**, lista para **Vercel**.

## Desarrollo local

```bash
npm install
cp .env.example .env.local   # opcional: WEB3FORMS_ACCESS_KEY
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Documentación

- [Estructura del proyecto Next.js](./docs/ESTRUCTURA-NEXT.md)
- [HTML, secciones y CSS](./docs/HTML-CSS.md)
- [Dominio: cPanel → Vercel](./docs/DOMINIO-VERCEL.md)

## Contacto en producción

1. Crea un access key en [web3forms.com](https://web3forms.com).
2. En Vercel → Settings → Environment Variables: `WEB3FORMS_ACCESS_KEY`.

## Deploy

Push a GitHub y conecta el repo en Vercel (raíz del repositorio, sin subcarpeta).