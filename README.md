# 21-15-9 VQN — Sitio web

Sitio estático (HTML + CSS + JS, sin build).

## Deploy en Vercel

**Opción A — Arrastrar y soltar**
1. Entrá a vercel.com → Add New → Project.
2. Subí esta carpeta (o importala desde un repo de GitHub).
3. Framework Preset: **Other**. Sin build command, output directory vacío.
4. Deploy.

**Opción B — CLI**
```bash
npm i -g vercel
cd vqn-web
vercel        # preview
vercel --prod # producción
```

## Pendientes
- Planes muestran "Consultá" (los botones abren WhatsApp con el plan). Si querés publicar precios, reemplazá `Consultá` en `.price`.
- Si querés mostrar el valor de la clase de prueba, editá `.hero__note` y el texto de Contacto en `index.html`.
- `og:image` usa una ruta relativa; cuando tengas dominio, cambiala por la URL absoluta.
