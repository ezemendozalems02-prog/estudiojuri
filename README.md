# Legal Libra – Toledo | Tambourindeguy

Sitio institucional. Next.js (App Router), TypeScript, Tailwind CSS y Motion (Framer Motion).

```bash
npm install
npm run dev      # desarrollo: http://localhost:3000
npm run build && npm start
```

## Qué editar

| Qué | Dónde |
| --- | --- |
| WhatsApp, correo, dirección, horarios, redes | `src/config/site.ts` |
| Mensajes de WhatsApp por sección | `src/config/whatsapp.ts` |
| Áreas y servicios (`published: false` oculta un área) | `src/content/areas.ts` |
| Pilares, etapas, diferenciales, preguntas frecuentes | `src/content/home.ts` |
| Envío del formulario, dominio, Analytics, Search Console | `.env.local` (copiar `.env.example`) |
| Logo | `src/components/brand/logo.tsx`, más `icon.svg`, `apple-icon.png` y `opengraph-image.png` en `src/app` |
| Colores y tipografías | `src/app/globals.css`, `src/app/layout.tsx` |

Un área nueva necesita también su mensaje en `src/config/whatsapp.ts`; TypeScript lo exige.

## Antes de publicar

- [ ] Reemplazar el isotipo provisorio por el logo original.
- [ ] Cargar los datos de contacto. Sin número, los botones de WhatsApp llevan al formulario.
- [ ] Configurar SMTP o webhook. Sin destino, en producción el formulario informa que no está disponible.
- [ ] Definir `NEXT_PUBLIC_SITE_URL` antes de compilar.
- [ ] Validar con el estudio: áreas y descripciones, preguntas frecuentes, política de privacidad y aviso legal.

## Fotografías

Wikimedia Commons, recortadas y viradas a la paleta del sitio. No muestran instalaciones del estudio.

| Archivo en `src/assets` | Original | Licencia |
| --- | --- | --- |
| `hero.jpg` | Pension Building, HABS DC,WASH,152-47 | Dominio público |
| `penal.jpg` | Center court corinthian capitals, HABS | Dominio público |
| `cta.jpg` | Law library at Umich, Cadop | CC0 |
| `areas.jpg` | Indiana Supreme Court Law Library bookshelves, LingLass | CC0 |
| `estudio.jpg` | Paris – A bookshop with filled bookshelves, Janko Ferlič | CC0 |
