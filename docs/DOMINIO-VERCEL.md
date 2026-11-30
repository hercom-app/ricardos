# Dominio `ricardosymas.com`: de cPanel a Vercel

La web vive en **Vercel**. El DNS y el correo siguen en **cPanel (Intelis)**. No hay que borrar el dominio ni vaciar el Zone Editor.

## Qué hace cada lado

| Dónde | Función |
|--------|---------|
| **Vercel** | Hosting del sitio Next.js. Ahí se añade el dominio y se copian los registros que pide. |
| **cPanel → Zone Editor** | Agenda DNS del dominio. Solo se **editan** los registros de la web. El resto se deja. |
| **Intelis (nameservers)** | `ns1.intelisperu.com` y `ns2.intelisperu.com`. Siguen siendo el DNS hasta que se cambien nameservers. |

El Zone Editor no es el hosting de archivos. Es la lista que dice a internet: “la web va aquí, el correo allá”. Si se borran las ~65 filas, se cae web, correo y subdominios (`comercial`, `webmail`, `cpanel`, etc.).

## Orden que se siguió

1. Publicar el repo en Vercel (root `.`, variable `WEB3FORMS_ACCESS_KEY`).
2. En Vercel: **Settings → Domains → Add** `ricardosymas.com` y `www.ricardosymas.com`.
3. Copiar los valores **de ese proyecto** (no de un tutorial: la IP y el CNAME cambian).
4. En cPanel, **editar** solo los registros de la web (abajo).
5. En Vercel, recargar el dominio hasta **Valid Configuration**.
6. Probar en ventana privada / sin caché. El TTL del A viejo era 14400 s (~4 h); Google y el navegador pueden seguir mostrando el sitio de Intelis hasta que caduque.

## Registros de la web (los que se cambiaron)

Valores actuales de este proyecto:

| Tipo | Nombre | Destino | Antes (Intelis) |
|------|--------|---------|-----------------|
| **A** | `ricardosymas.com.` (`@`) | `216.198.79.1` | `50.31.174.169` |
| **CNAME** | `www.ricardosymas.com.` | el host que muestre Vercel | `ricardosymas.com` |

Vercel puede mostrar primero el CNAME genérico `cname.vercel-dns.com` y luego **DNS Change Recommended** con uno del proyecto, por ejemplo:

`eelb6475d9c5880c.vercel-dns-017.com`

Eso no es un error: el dominio ya está conectado. Conviene actualizar el CNAME de `www` al valor nuevo. En cPanel el nombre es solo `www`, no `www.ricardosymas.com`.

En Vercel, `ricardosymas.com` redirige **308** a `www.ricardosymas.com` (opción *Redirect to Another Domain*). Guardar ese redirect.

### Qué no tocar en Zone Editor

Dejar como están (siguen en `50.31.174.169` o sus TXT/CNAME):

- `ftp`, `cpanel`, `webmail`, `whm`, `webdisk`, `cpcontacts`, `cpcalendars`
- todo `comercial.ricardosymas.com` (ese subdominio sigue en Intelis)
- TXT de verificación (Google, Microsoft), `_dmarc`, `_domainkey`
- el SPF actual (ya se actualizó; ver abajo). No volver al valor anterior
- CNAME largos de validación SSL (`*.mail.…`, `_acme-challenge`, comodoca)

No cancelar el hosting de Intelis mientras los nameservers sigan ahí: si se cancela, Intelis deja de resolver el dominio.

## Correo `@ricardosymas.com`

Vercel **no** da buzones (ni en plan free ni de pago). El correo sigue en cPanel. **Recibir ya funciona** (noviembre 2026).

### Qué pasó, en sencillo

La web y el correo compartían la misma dirección. Al mover la web a Vercel, el correo se fue con ella.

1. El buzón vive en el servidor de Intelis (`50.31.174.169`).
2. El registro **MX** dice: “los correos van a `mail.ricardosymas.com`”.
3. Ese nombre **no tenía registro**. Antes el correo usaba la IP del dominio, y esa IP pasó a ser la de Vercel.
4. Quien escribía a `@ricardosymas.com` no encontraba el servidor, o el mensaje se retrasaba.

La solución fue volver a decirle a internet dónde está el correo, sin tocar la web:

- Crear **A** `mail` → `50.31.174.169`.
- Dejar el **MX** apuntando a `mail.ricardosymas.com`.
- En cPanel, **Enrutamiento de correo** = intercambiador **local** (el buzón está en este servidor).
- **Greylisting** apagado (con él encendido, el primer correo de alguien nuevo tardaba mucho).
- Actualizar el **SPF** para que Gmail y Hotmail acepten lo que sale de Intelis (la IP de envío es `50.31.174.162`, distinta de la del buzón).

Para separar web y correo:

| Registro | Cómo debe quedar |
|----------|------------------|
| **A** `mail.ricardosymas.com.` | `50.31.174.169` (no CNAME a `ricardosymas.com`) |
| **MX** `ricardosymas.com.` | destino `mail.ricardosymas.com` (prioridad 0) |
| **A** `webmail.ricardosymas.com.` | `50.31.174.169` (ya estaba) |

Webmail: `https://webmail.ricardosymas.com`.

Si `mail.ricardosymas.com` no tiene registro **A**, el MX no resuelve y el correo no llega. Comprobarlo en Zone Editor después de mover la web.

### SPF: valor anterior y el que quedó

Al pasar el **A** del dominio a Vercel, `+a` dejó de ser la IP del correo. El servidor de Intelis envía desde **`50.31.174.162`**, que no estaba en el SPF. Email Deliverability marcaba *SPF record not valid* y DMARC fallaba por eso. Los envíos se retrasaban o iban a spam.

Mecanismos que cPanel pide incluir: `ip4:50.31.174.162` y `include:relay.mailchannels.net`.

| | Valor |
|--|--------|
| **Antes** | `v=spf1 include:relay.mailchannels.net +a +mx ~all` |
| **Ahora** (publicado) | `v=spf1 +a +mx +ip4:50.31.174.162 +include:relay.mailchannels.net ~all` |

Nombre del TXT: `ricardosymas.com.` Solo puede haber **un** SPF. Se instala con **Email Deliverability → Install The Suggested Record** (sustituye el anterior; no se añade un segundo TXT).

Otros datos de esa pantalla (no cambiar):

- DKIM `default._domainkey.ricardosymas.com`: válido.
- PTR: `162.174.31.50.in-addr.arpa` → `priva28.privatednsorg.com`.
- HELO al enviar: `priva28.privatednsorg.com` (servidor Intelis; es informativo).

### Ajustes en cPanel (correo), no en Zone Editor

| Dónde | Antes | Ahora |
|--------|--------|--------|
| **Email Routing** | riesgo de *Automático* (ve el A de Vercel y trata el correo como remoto) | **Intercambiador de correo local** |
| **Greylisting** | Encendido (el primer correo de un remitente nuevo se retrasa minutos) | **Apagado** en `ricardosymas.com` |

Accesos: [cpanel.ricardosymas.com](https://cpanel.ricardosymas.com) y [webmail.ricardosymas.com](https://webmail.ricardosymas.com). `www.ricardosymas.com/cpanel` ya no abre el panel: esa URL la sirve Vercel.

### Alternativas si se deja Intelis

Vercel no sustituye el correo. Opciones: seguir con cPanel, reenvío (Cloudflare Email Routing, ImprovMX) o un proveedor de buzones (Zoho, Google Workspace, Microsoft 365).

## Por qué “no apuntaba” a Vercel

La config en cPanel ya era correcta. Lo que fallaba era **caché**:

- TTL del A antiguo: **14400** segundos. Google (8.8.8.8) puede servir `50.31.174.169` horas después del cambio.
- El navegador guarda cookies y caché del sitio viejo.
- Vercel redirige el apex a `www`. Si `www` aún resolvía a Intelis, se veía el HTML/404 del hosting anterior.

Comprobar: ventana privada, otro DNS (`1.1.1.1`), o `https://ricardos.vercel.app` (mismo deploy, sin DNS del dominio).

## Cómo verificar

```text
# Debe ser 216.198.79.1 (Vercel), no 50.31.174.169
nslookup ricardosymas.com

# Debe ser CNAME al host vercel-dns que pida el dashboard
nslookup www.ricardosymas.com
```

En las cabeceras HTTP debe aparecer `Server: Vercel`. En el dashboard, check azul en apex y `www` (el aviso amarillo *DNS Change Recommended* es el CNAME genérico vs. el del proyecto).

## Si más adelante se cancela Intelis

Antes de cancelar el hosting:

1. Pasar nameservers a Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`) **o** a otro DNS.
2. Recrear en ese DNS los MX, SPF, DKIM y `mail` si el correo debe seguir existiendo.
3. Recrear `comercial.ricardosymas.com` si ese subdominio sigue en uso.

Hasta entonces, se paga Intelis por **dominio + DNS + correo**, no por la web.
