/**
 * Optimiza las fotografías del hotel para la web.
 *
 * 1. Copie las fotos originales (JPG/PNG/WebP, autorizadas) en
 *    fotos-originales/<carpeta>/, por ejemplo fotos-originales/fachada/principal.jpg
 * 2. Ejecute: npm run images
 * 3. Se generan en public/images/<carpeta>/:
 *      principal.webp      (máx. 2000 px de ancho)
 *      principal-800.webp  (800 px, para móviles)
 * 4. En src/config/hotel.ts use:
 *      src: '/images/fachada/principal.webp', srcSmall: '/images/fachada/principal-800.webp'
 */
import { mkdir, readdir, stat } from 'node:fs/promises'
import { basename, extname, join, relative } from 'node:path'
import sharp from 'sharp'

const SRC = 'fotos-originales'
const OUT = 'public/images'
const exts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff'])

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(p)
    else if (exts.has(extname(entry.name).toLowerCase())) yield p
  }
}

let count = 0
try {
  await stat(SRC)
} catch {
  console.log(`No existe la carpeta ${SRC}/. Créela y copie allí las fotografías.`)
  process.exit(0)
}

for await (const file of walk(SRC)) {
  const rel = relative(SRC, file)
  const folder = join(OUT, rel.split(/[\\/]/).slice(0, -1).join('/'))
  const name = basename(file, extname(file))
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .toLowerCase()
  await mkdir(folder, { recursive: true })
  const img = sharp(file).rotate() // respeta la orientación EXIF y elimina metadatos
  await img.clone().resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(folder, `${name}.webp`))
  await img.clone().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 74 }).toFile(join(folder, `${name}-800.webp`))
  const web = '/' + join(folder, name).replace(/\\/g, '/').replace(/^public\//, '')
  console.log(`✓ ${rel}\n    src: '${web}.webp', srcSmall: '${web}-800.webp'`)
  count++
}
console.log(count ? `\n${count} fotografía(s) optimizada(s).` : `No se encontraron imágenes en ${SRC}/.`)
