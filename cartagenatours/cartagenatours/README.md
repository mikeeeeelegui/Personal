# Mundo Artes Tours · Web de experiencias en Cartagena de Indias

Diseño tropical con zoom cinematográfico, parallax, olas animadas y tarjetas 3D interactivas (respeta `prefers-reduced-motion`).

Sitio estático (React 19 + TypeScript + Vite + Tailwind + Motion + Lucide), listo para **GitHub Pages**.
Incluye los **69 servicios** del catálogo, buscador, filtros, "Mi selección" (cotizar varios planes juntos), fichas de detalle, galería con lightbox, formulario que abre WhatsApp, FAQ, SEO y animaciones que respetan `prefers-reduced-motion`.

## 1. Instalar y ejecutar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # valida tipos y genera /dist
npm run preview    # prueba el build en http://localhost:4173
```

## 2. Lo primero que debes cambiar

| Qué | Dónde |
|---|---|
| **Número de WhatsApp** (hoy es el placeholder `573XXXXXXXXX`) | `src/config/site.ts` → `WHATSAPP_NUMBER` (código de país + número, sin `+` ni espacios) |
| Nombre, eslogan, descripción, colores, menú | `src/config/site.ts` |
| Instagram, correo, teléfono, dirección | `src/config/site.ts` → `contact` (los campos vacíos no se muestran) |

Mientras el número sea el placeholder, los botones abren WhatsApp con el mensaje listo pero sin destinatario.

## 3. Cambiar fotos y videos (sin tocar código)

Cada servicio tiene su propia carpeta: `src/assets/tours/<nombre-del-servicio>/` (ya están creadas las 69; el nombre es el mismo de la URL, p. ej. `/tour/bora-bora-vip`).

| Archivo que pones en la carpeta | Qué hace |
|---|---|
| `foto1.png` (o .jpg, .webp, .avif) | **Portada** del servicio (reemplaza la foto de ejemplo) |
| `foto2.jpg`, `foto3.jpg`, ... | Más fotos en la galería de la ficha |
| `video1.mp4` (o .webm) | Video: se reproduce al pasar el cursor por la tarjeta, de fondo en la cabecera de la ficha y en la galería |

- Puedes poner cuantas fotos quieras; se ordenan por el número del nombre. Mayúsculas o minúsculas da igual.
- Si una carpeta está vacía, el servicio muestra fotos de ejemplo (Unsplash).
- Videos: mejor MP4 (H.264), menos de 15 MB y sin sonido necesario (se reproducen en silencio). Fotos: 1600 px de ancho, menos de 400 KB.

**Portada de la página principal** (`src/assets/photos/`):
- `hero.jpg` reemplaza la foto principal; `hero2.jpg` ... `hero6.jpg` agregan fotos al carrusel con zoom lento.
- `hero.mp4` (o `hero.webm`) pone un **video de fondo** en la portada (reemplaza el carrusel).
- Otras fotos de la web (galería, destino, etc.): ver `src/assets/photos/LEEME.txt` (`velero.jpg`, `murallaVista.jpg`, ...).

> **Importante:** estas carpetas se leen al compilar la web. Después de agregar archivos hay que volver a compilar y publicar (ver sección 5). Con el workflow incluido, basta con hacer `git push`.

## 4. Editar los servicios

Todo sale de `src/data/catalog.ts` (título, qué incluye, qué no incluye, notas). Ahí puedes corregir textos, agregar o quitar servicios. La categoría y las etiquetas (open bar, snorkel, etc.) se deducen automáticamente en `src/data/tours.ts`.

- **Precios**: no hay precios inventados. Si defines `price` en un servicio (ver tipo `Tour` en `tours.ts`) se mostrará; si no, aparece "Consulta disponibilidad y precio".
- **Reseñas**: `src/data/testimonials.ts` está vacío a propósito; la sección aparece solo cuando agregues reseñas reales.
- `scripts/build_catalog.py` regenera `catalog.ts` desde un `.txt` del catálogo (opcional).

## 5. Publicar en GitHub Pages

1. Crea un repositorio y sube el proyecto (`git push` a la rama `main`).
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que compila con la ruta correcta (`/<nombre-del-repo>/`) y publica.

El build genera además `404.html` (para que las rutas funcionen al recargar), una página HTML por servicio con su propio título/descripción, `robots.txt` y `sitemap.xml`.

**Dominio propio o repo `usuario.github.io`**: define `BASE_PATH=/` y `SITE_URL=https://tudominio.com` en el workflow.

Para probar el build con subruta en local:

```bash
BASE_PATH=/mi-repo/ SITE_URL=https://usuario.github.io npm run build && npm run preview
```

## Tipografías

Se cargan desde el propio proyecto (no dependen de Google): **Bricolage Grotesque** (títulos), **Figtree** (texto) y **Yellowtail** (palabras destacadas en letra manuscrita). Para cambiarlas edita `src/main.tsx` (imports `@fontsource…`) y `tailwind.config.js` (`fontFamily`).

## 6. Estructura

```
src/
  config/site.ts        datos de la empresa y WhatsApp
  data/                 catalog.ts, tours.ts, images.ts, content.ts, testimonials.ts
  components/           secciones y piezas de UI
  pages/                Home, TourPage, NotFound
  hooks/                selección, scroll, etc.
  utils/                mensaje de WhatsApp, imágenes, tema
  assets/photos|tours/  tus fotos (ver arriba)
```

## Notas

- Las imágenes de ejemplo se cargan desde Unsplash; si alguna falla se muestra un fondo ilustrado. Reemplázalas por fotos propias.
- La intro animada se muestra una vez por sesión y se puede saltar.
- Accesibilidad: enlace "saltar al contenido", filtros con `aria-pressed`, lightbox con foco y teclado (Esc, ← →), formularios con etiquetas.

## Idioma (ES / EN)
El botón **ES | EN** está en la barra superior. Todo el catálogo tiene traducción al inglés (`src/data/catalog.en.ts`).
El mensaje de WhatsApp sale en el idioma elegido.

## Fotos y videos por ranura
Cada tour tiene 3 fotos por defecto. En `src/assets/tours/<nombre-del-tour>/`:
- `foto1.png` reemplaza la foto 1; `foto2.jpg` la 2; `foto3` la 3. Si no pones una, queda la de por defecto. `foto4`, `foto5`… se agregan.
- `video1.mp4` reemplaza una foto por defecto (la última que siga sin reemplazar); `video2.mp4` otra, y así.
Después ejecuta `npm run build` (o súbelo y deja que el workflow compile). Las carpetas ya compiladas no leen archivos nuevos.

## Secciones nuevas (rediseño)
- **Mapa de aventuras** (`src/components/MapSection.tsx`): mapa ilustrado con lanchas animadas; los pines llevan a los tours de cada categoría. Rutas, pines y textos se editan al inicio del archivo (`ROUTES`, `PINS`).
- **Texto que se enciende al hacer scroll** (`ScrollWords.tsx`), **lanchas sobre las olas** (`Wave boat`), y panel con hora real de Cartagena en el inicio (`Vibes.tsx`).

## Portada "Viaje" (`src/components/Voyage.tsx`)
Escena fija que avanza con el scroll: la lancha navega de la ciudad amurallada a las islas, el beach club, Playa Blanca, el atardecer y la noche con plancton. Capítulos, colores del cielo y ubicación de cada lugar se editan en ese archivo (`STOPS`, `CHAPTERS`, `SKY_*`, `World`).


## Versión simple (actual)
Diseño blanco y claro: el buscador y los tours aparecen de inmediato en el inicio, botones de WhatsApp verdes. Se quitaron intro, animaciones y efectos. La versión animada anterior quedó en la copia `cartagena-tours-version-animada.zip`.

## Idiomas y logo
Idiomas: ES / EN / FR. El francés está en src/i18n/fr.ts (interfaz) y src/data/catalog.fr.ts (catálogo). El logo es public/logo.png (se cambia con site.logoFile).

## Estructura actual
Inicio (portada con capítulos) · Tours · Destinos · Nosotros · Contacto (cotización + datos en una sola sección). Se quitaron Preguntas frecuentes y la sección Cómo cotizar separada.

## Dónde van las fotos
- **Portada y destinos:** `src/assets/photos/` (nombres en LEEME.txt dentro de esa carpeta).
- **Cada tour:** `src/assets/tours/<nombre-del-tour>/` con `foto1.jpg`, `foto2.jpg`, `video1.mp4`…
- Luego: `BASE_PATH=/mundoartes/ SITE_URL=https://www.mikeleguizamo.com npm run build` y subir la carpeta `dist` renombrada a `mundoartes`.
