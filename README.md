# Tecnovaris — Réplica web

Réplica de `mossraven.com` con identidad visual propia (paleta verde azulado + dorado), estructura y contenidos equivalentes, e integración de pagos con **Etomin**.

## Ejecutar

```bash
npm install
npm run dev     # http://localhost:4018
npm run build   caca
npm start       # http://localhost:4018
```

## Dependencias

Instaladas en sus versiones más recientes: Next.js 16.4.6, React 19.3.1, Axios 1.21.1, Resend 6.41.0, TypeScript 7.0.2 y tipos actualizados. `npm audit` reporta **0 vulnerabilidades**.

## Configuración

Edita `.env` (claves vacías a la espera de tus valores):

```env
ETOMIN_USER=
ETOMIN_PASSWORD=
ETOMIN_BASE_URL=
RESEND_API_KEY=
EMAIL_FROM=
ADMIN_EMAIL=
NEXT_PUBLIC_SITE_URL=
```

- Pagos: `src/lib/etomin.ts` (autenticación → tokenización → venta). Los datos de tarjeta se manejan solo en el servidor.
- Correos: `src/lib/mail.ts` envía confirmación al cliente y aviso `[FWD]` a `ADMIN_EMAIL` (por defecto `hello@tecnovaris.com.mx`).

## Rutas

`/`, `/shop`, `/product/[slug]`, `/cart`, `/checkout`, `/personalizado`, `/success`, `/aviso-de-privacidad`, `/terminos-y-condiciones`, `/politica-de-reembolsos`, `/api/contact`, `/api/payment`.

## Idiomas

Diccionarios en `src/dictionaries/es.json` y `en.json`. El selector de la cabecera cambia de idioma con un clic y guarda la preferencia en `localStorage` y en `?lang=`.

## Imágenes

Las fotos están descargadas en `public/` (Unsplash, licencia libre) para evitar dependencias externas y acelerar la carga.

Debes colocar manualmente en `public/` estos archivos:

- `visa.svg`
- `mastercard.svg`
- `etomin.svg`

Mientras no estén, el sitio muestra etiquetas de texto de respaldo en el footer y el checkout; no se rompe la interfaz.

El logo minimalista (`public/logo.svg`, `logo-light.svg` e `isologo.svg`) fue diseñado para esta paleta.
