# Hotel Tuvalú · Código fuente del sitio web

Sitio web del **Hotel Tuvalú**, Calle 21 #22-15, Paipa, Boyacá, Colombia (RNT 6864).
Construido con React, TypeScript, Tailwind CSS 4, Framer Motion y Lucide.

## Puesta en marcha

```bash
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # compilación para producción en dist/
npm run preview   # vista previa de la compilación
npm run images    # optimiza fotografías (ver más abajo)
```

`dist/` es un sitio estático: sirve en cualquier hosting con HTTPS (GitHub Pages, Netlify, Vercel, Cloudflare Pages, cPanel/Apache, Nginx).

## Publicar en GitHub Pages

La carpeta principal del repositorio ya contiene el sitio compilado (index.html, assets, images…). GitHub Pages lo muestra tal cual, sin compilar nada.

Para cambiar algo del sitio: edite los archivos de `codigo-fuente/`, y dentro de esa carpeta ejecute `npm install` (solo la primera vez) y luego `npm run publicar`. Eso compila y reemplaza los archivos publicados en la carpeta principal. Después suba los cambios a GitHub.

## Reservas: todo por WhatsApp y teléfono

El sitio no tiene formularios que envíen datos a un servidor. Cada botón de reserva o consulta abre WhatsApp (311 231 0090) con el mensaje ya redactado, y los botones "Llamar" marcan el mismo número. Para cambiar el número, edite `contact` en `src/config/hotel.ts`. Los textos de cada botón están en `src/components/ui/WhatsAppButton.tsx` (`waMsg`).

Las habitaciones (sencilla, doble, triple y familiar) son categorías de muestra: confirme o ajuste nombres, capacidades, camas y precios en `rooms`.

## Todo se edita en un solo archivo

**`src/config/hotel.ts`** contiene todos los datos del hotel: contacto, servicios, habitaciones, horarios, fotografías, preguntas frecuentes, atractivos de Paipa y datos legales. Al compilar, ese mismo archivo genera el sitemap, el robots.txt, las etiquetas Open Graph y los datos estructurados Schema.org (tipo `Hotel`).

### Datos pendientes de confirmar con la administración

Según el brief, en el sitio no hay ningún dato inventado. Lo que no está confirmado quedó vacío y aparece en el sitio como "Pendiente de confirmación":

| Dato | Campo en `hotel.ts` | Mientras esté vacío |
|---|---|---|
| Teléfono | `contact.phoneDisplay`, `contact.phoneDial` | Aparece como pendiente |
| WhatsApp | `contact.whatsapp` (solo dígitos, ej. `573001234567`) | No se muestra el botón flotante; el buscador pasa las fechas al formulario |
| Correo | `contact.email` | Aparece como pendiente |
| Receptor del formulario | `forms.contactEndpoint` | El formulario muestra un error honesto (no simula el envío) |
| Motor de reservas | `booking.engineUrl` | La consulta se envía por WhatsApp o al formulario |
| Horarios de entrada y salida | `booking.checkIn`, `booking.checkOut` | La pregunta frecuente invita a consultar |
| Horario del desayuno y del restaurante | `restaurant.breakfastHours`, `restaurant.restaurantHours` | "Consúltalo con recepción" |
| Categorías y tarifas de habitaciones | `rooms` | Se muestra una galería general y un botón de consulta |
| Wi-Fi y parqueadero gratuitos | `services[].free` | No se anuncia la gratuidad |
| Respuestas sobre desayuno incluido y mascotas | `faqs[].answer` | Invitación a escribir |
| Redes sociales | `social.instagram`, `social.facebook` | Se ocultan |
| Razón social, NIT y correo de datos | `legal.*` | Aparecen como pendientes en las políticas |

Cuando todo esté completo, ponga `showPendingMarkers: false` para ocultar las marcas que quedan.

### Orden de los canales de envío

- **Buscador de disponibilidad:** motor de reservas → WhatsApp con el mensaje redactado → formulario de contacto con las fechas ya cargadas.
- **Formulario de contacto:** endpoint (POST JSON) → WhatsApp → correo → mensaje de error claro.

En ningún caso el sitio dice "enviado" si la solicitud no se procesó, y no simula disponibilidad ni confirma reservas.

## Logo

El emblema del hotel está en `public/logo/emblema-tuvalu.png`, recortado del logo original (`public/logo/logo-hotel-tuvalu-original.jpg`). El nombre "HOTEL TUVALU · PAIPA - BOYACÁ" se escribe con letras en `src/components/ui/Logo.tsx`, para que se lea bien sobre fondo claro y oscuro. Si consigue el logo en alta resolución (PNG con fondo transparente o SVG), reemplace el emblema con el mismo nombre de archivo.

## Fotografías

Las cuatro fotos de **Descubre Paipa** (piscinas termales, Lago Sochagota, parque principal y Pantano de Vargas) vienen de Wikimedia Commons con licencias Creative Commons (CC BY-SA). El crédito de cada autor se muestra debajo de cada foto y debe conservarse. Están en `public/images/paipa/`.

En la carpeta no hay ninguna fotografía de otro hotel ni ninguna imagen genérica. Cada espacio reservado lleva la descripción de la foto que debe ir allí.

1. Copie las fotos originales **propias o autorizadas** en `fotos-originales/<carpeta>/` (fachada, zonas-comunes, habitaciones, restaurante, instalaciones, paipa).
2. Ejecute `npm run images`. Se generan versiones WebP de 2000 px y 800 px en `public/images/`.
3. Pegue las rutas que imprime el comando en `src/config/hotel.ts` (campos `src` y `srcSmall`).

Prioridad: `heroPhoto` (fachada), `aboutPhoto`, `roomsGallery`, `restaurant.photos` y `gallery`. Las fotos de los atractivos de Paipa deben tener licencia; anote la fuente en `credit`. Las imágenes de Booking, Viajes Falabella u otros portales solo pueden usarse con autorización de su titular.

## Formulario de contacto: conexión

Configure `forms.contactEndpoint` con la URL de un servicio de formularios (Formspree, Getform, Basin) o de un endpoint propio que acepte `POST` en JSON con estos campos: `nombre`, `correo`, `telefono`, `llegada`, `salida`, `huespedes`, `mensaje`, `autorizacion_datos`. El formulario incluye un campo trampa contra bots y un tiempo mínimo de diligenciamiento. En el servidor, agregue limitación de frecuencia (rate limiting) y, si es posible, Turnstile o reCAPTCHA. Nunca ponga claves secretas en el código del frontend.

## Estructura

```
src/
  config/hotel.ts        ← datos centrales del hotel y SEO
  components/layout/     Header, Footer, FloatingActions, nav
  components/ui/         Photo, Lightbox, Accordion, Button, Logo, Reveal…
  sections/              Hero, BookingSearch, About, Rooms, Services, Restaurant,
                         Discover, Gallery, Location, Faq, Contact
  pages/LegalPage.tsx    Política de privacidad y tratamiento de datos (Ley 1581 de 2012)
  lib/                   canales (WhatsApp, mapas), fechas, validación
  styles/index.css       identidad visual (paleta y tipografías)
seo.plugin.ts            genera metadatos, Schema.org, sitemap.xml y robots.txt
scripts/optimize-images.mjs
```

## Calidad incluida

- Diseño responsive, menú móvil y barra inferior fija con "Reservar" en teléfonos.
- Accesibilidad: navegación con teclado, foco visible, etiquetas ARIA, enlace "Saltar al contenido" y visor con foco atrapado (se cierra con Esc y se navega con las flechas).
- `prefers-reduced-motion` respetado en todas las animaciones.
- Tipografías alojadas en el propio sitio (Fraunces y Manrope), sin dependencias externas salvo el mapa de Google.
- Las políticas legales son un texto base: deben ser revisadas por el asesor legal del hotel antes de publicarse.
