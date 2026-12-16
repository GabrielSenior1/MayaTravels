# Maya Travels S.A.S. — Sitio Web Oficial

Sitio web institucional, bitácora de viajes y experiencia dedicada a la **Ruta Macondo** para **Maya Travels S.A.S.** (Santa Marta, Colombia · NIT `902107722` · RNT `3017352`).

## Cómo actualizar viajes, blog e Instagram desde GitHub

Toda la información es estática y editable directamente en este repositorio (cada cambio guardado en `main` dispara automáticamente el redespliegue en Vercel):

1. **Datos de contacto y WhatsApp (`src/data/agency.ts`):**
   - Edita `whatsappNumber` con el número en formato internacional sin signos (ej. `"573001234567"`). Todos los botones de cotización del sitio apuntarán automáticamente a `wa.me`.
2. **Nuevos viajes o crónicas del blog (`src/data/trips.json`):**
   - Agrega un bloque JSON con `slug`, `title`, `category`, `location`, `coverImage`, `excerpt`, `sections` y `gallery`.
   - Sube las fotografías optimizadas dentro de `public/media/blog/`.
3. **Clips y publicaciones de `@mayatravels4` (`src/data/instagram.json`):**
   - Agrega nuevas tarjetas de tipo `"reel"` o `"photo"` apuntando a `mediaUrl` y `instagramUrl`.

## Desarrollo local

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run type-check
npm run build
```
