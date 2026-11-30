# Formulario de contacto (correo, sin base de datos)

Cada envío genera **dos correos** vía SMTP de cPanel (`mail.ricardosymas.com`):

1. **Equipo** → `CONTACT_TO` (`ventas@ricardosymas.com`) con los datos del formulario. **Reply-To** = correo del visitante.
2. **Visitante** → confirmación automática (“Recibimos tu requerimiento”) en el email que escribió.

El remitente visible es `CONTACT_FROM` (`ventas@ricardosymas.com`).

Las plantillas HTML son corporativas (logo, tipografía limpia, botón oscuro, pie con enlaces). El logo se incrusta como adjunto CID para que se vea sin depender de una URL externa.

## Variables en Vercel

Proyecto → **Settings** → **Environment Variables** → añadir para **Production** (y Preview si pruebas previews):

| Variable | Valor |
|----------|--------|
| `SMTP_HOST` | `mail.ricardosymas.com` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | `ventas@ricardosymas.com` |
| `SMTP_PASS` | contraseña de esa cuenta en cPanel (**secreto**) |
| `CONTACT_TO` | `ventas@ricardosymas.com` |
| `CONTACT_FROM` | `ventas@ricardosymas.com` |
| `CONTACT_FROM_NAME` | `Ricardos y Más` |
| `CONTACT_SITE_URL` | `https://www.ricardosymas.com` |

No subas `SMTP_PASS` al repositorio. Vive en `.env.local` (local) y en Vercel (producción).

Después de guardar en Vercel: **Deployments** → **⋯** del último deploy → **Redeploy**.

## Local

```bash
cp .env.example .env.local
# Completar SMTP_PASS en .env.local (entre comillas si tiene $ u otros símbolos)
npm run dev
```

## Si el puerto 465 falla en Vercel

Prueba:

- `SMTP_PORT=587`
- `SMTP_SECURE=false`

## Confirmación en la web

Además del correo, el formulario muestra un mensaje verde de éxito en la misma página (`ContactSection`).

## DNS del buzón

El SMTP usa `mail.ricardosymas.com`. SPF, registro A de `mail`, enrutamiento local y greylisting: [DOMINIO-VERCEL.md](./DOMINIO-VERCEL.md).
