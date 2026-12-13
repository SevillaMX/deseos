# Conectar dreamcubator.sueños.io

El sitio es estático (HTML + CSS + JS, sin build). Vive en el repo `deseos`, carpeta `sites/dreamcubator/`.

## 1. Dominios que hay que comprar
- **sueños.io** (con ñ). En DNS y en los paneles se escribe en punycode: **xn--sueos-qta.io**.
- **suenos.io** (sin ñ), recomendado: mucha gente no sabe escribir la ñ en el celular o en un correo, y algunos programas muestran el punycode feo. Redirige a sueños.io.
- contento.pro ya es tuyo: se redirige a dreamcubator.sueños.io.

## 2. Publicarlo en Vercel (5 min)
1. Vercel → Add New → Project → importar el repo `deseos`.
2. Root Directory: `sites/dreamcubator`. Framework: Other. Sin build command.
3. Deploy.

## 3. Conectar los dominios (en Vercel → Settings → Domains)
| Dominio en Vercel | Qué muestra | Registro DNS |
|---|---|---|
| `dreamcubator.xn--sueos-qta.io` | Página madre Dreamcubator | CNAME `dreamcubator` → `cname.vercel-dns.com` |
| `xn--sueos-qta.io` | Página de sueñOS.io | A `@` → `76.76.21.21` |
| `suenos.io` | Redirige a sueños.io | A `@` → `76.76.21.21` |
| `contento.pro` | Redirige a dreamcubator.sueños.io | A `@` → `76.76.21.21` (redirect en Vercel) |

Vercel saca el certificado HTTPS solo. Los cambios de DNS tardan de minutos a unas horas.

## 4. Ligas pendientes
Todas viven en `assets/config.js`: registro del Grand Opening (formulario GHL), checkouts PayPal del paquete $999 MXN (un solo pago) y de Software $3,333 MXN, y el formulario de aplicación a Startup/Studio. Mientras estén vacías, el botón dice "Liga de pago pendiente".

## 5. Registro del Grand Opening
El formulario manda los datos a la base única (Floot BranDNA, `POST /_api/hub/lead` con `herramienta: "grand-opening"`). `vercel.json` reenvía `/_api/*` a `brandna.floot.app`, así que funciona en cuanto el sitio esté en Vercel. Falta que el hub acepte la herramienta `grand-opening` y la etiquete en GHL.
