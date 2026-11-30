# Formulario de contacto (correo, sin base de datos)

Cada envío genera **dos correos** vía SMTP de cPanel:

1. **Equipo** → `CONTACT_TO` (p. ej. `bejaranor@ricardosymas.com`) con todos los datos del formulario. **Reply-To** = correo del visitante.
2. **Visitante** → confirmación automática en el email que escribió en el formulario.

El remitente visible es `CONTACT_FROM` (p. ej. `bejaranor@ricardosymas.com`).

## Variables en Vercel

Proyecto → **Settings** → **Environment Variables** → añadir para **Production** (y Preview si pruebas previews):

| Variable | Valor ejemplo | Secreto |
|----------|----------------|---------|
| `SMTP_HOST` | `mail.ricardosymas.com` | no |
| `SMTP_PORT` | `465` | no |
| `SMTP_SECURE` | `true` | no |
| `SMTP_USER` | `bejaranor@ricardosymas.com` | sí |
| `SMTP_PASS` | contraseña de esa cuenta en cPanel | **sí** |
| `CONTACT_TO` | `bejaranor@ricardosymas.com` | no |
| `CONTACT_FROM` | `bejaranor@ricardosymas.com` | no |
| `CONTACT_FROM_NAME` | `Ricardos y Más` | no |

Después de guardar: **Deployments** → **⋯** del último deploy → **Redeploy** (sin caché si falla el SMTP).

## Crear la cuenta en cPanel

1. [cpanel.ricardosymas.com](https://cpanel.ricardosymas.com) → **Email Accounts**.
2. Crear o verificar `bejaranor@ricardosymas.com`.
3. Usar esa contraseña en `SMTP_PASS` (puedes regenerarla solo para el sitio).

## Local

```bash
cp .env.example .env.local
# Editar SMTP_PASS en .env.local
npm run dev
```

## Si el puerto 465 falla en Vercel

Prueba:

- `SMTP_PORT=587`
- `SMTP_SECURE=false`

## Confirmación en la web

Además del correo, el formulario muestra un mensaje verde de éxito en la misma página (`ContactSection`).

## DNS del buzón (referencia)

El SMTP usa `mail.ricardosymas.com`. El SPF, el registro A de `mail`, el enrutamiento local y el greylisting están documentados en [DOMINIO-VERCEL.md](./DOMINIO-VERCEL.md) (sección correo), con el valor anterior y el actual.

## Ya no se usa Web3Forms

El endpoint es `POST /api/contact` con **nodemailer** + SMTP. No hace falta `WEB3FORMS_ACCESS_KEY`.