# 💌 Carta Danini

## Cómo publicarla en GitHub Pages (5 minutos)

1. Entra a https://github.com y crea un repositorio nuevo (botón **New**). Ponle un nombre, por ejemplo `carta-danini`, y márcalo como **Public**.
2. En el repositorio vacío, haz clic en **"uploading an existing file"**.
3. Arrastra **todos los archivos de esta carpeta** (index.html, styles.css, script.js, config.js…) y haz clic en **Commit changes**.
4. Ve a **Settings → Pages**. En "Branch" elige **main** y carpeta **/ (root)**, y dale a **Save**.
5. Espera 1–2 minutos y recarga. Arriba aparecerá tu enlace:
   `https://TU-USUARIO.github.io/carta-danini/`

¡Listo! Ese es el link que le envías. No hay que compilar nada.

## El juego
Antes de la carta, Daniela tiene que pasar 5 niveles:
1. Completar su nombre (D__ie__ V_l__d_a _e_in_)
2. Encontrar en el calendario el día que empezaron a hablar (18 feb 2026) → contador en vivo desde las 11:45 a.m.
3. Su comida favorita (sushi)
4. El lugar de la primera cita (Osaki 🍣)
5. "¿Me amas?" (el botón "No" se escapa)

La contraseña **Daniniteamo** (en "🔑 ¿Tienes la llave secreta?") salta todo y abre la carta.
El progreso se guarda: si cierra la página, continúa donde iba.

## Personalizar
Abre **config.js** (con el Bloc de notas o directamente en GitHub con el lápiz ✏️) y cambia:
- `firma` → tu nombre
- `fechaInicio` → la fecha en que empezaron, ej. `"2024-02-14"` (activa el contador de tiempo juntos)
- `carta`, `razones`, `promesas`, `fraseFinal` → tus propias palabras

## Música (opcional)
Pon una canción en formato MP3 con el nombre exacto **musica.mp3** junto a index.html. Sonará al abrir el sobre y aparecerá un botón para pausarla.
