import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { site } from './src/config/site.ts'
import { tours } from './src/data/tours.ts'

/**
 * BASE_PATH  -> subruta de despliegue. En GitHub Pages: "/nombre-del-repo/". Por defecto "/".
 * SITE_URL   -> URL pública completa (https://usuario.github.io/repo). Opcional: activa sitemap,
 *               canonical y og:image absolutos.
 */
const base = normalizeBase(process.env.BASE_PATH ?? '/')
const siteUrl = (process.env.SITE_URL ?? site.siteUrl ?? '').replace(/\/+$/, '')

function normalizeBase(b: string) {
  let v = b.trim()
  if (!v.startsWith('/')) v = '/' + v
  if (!v.endsWith('/')) v += '/'
  return v
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function setMeta(html: string, o: { title: string; description: string; url?: string }) {
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(o.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(o.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(o.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(o.description)}$2`)
  if (o.url) {
    out = out
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${o.url}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${o.url}$2`)
  }
  return out
}

/** Genera una página HTML por tour (metadatos propios), 404.html, robots.txt y sitemap.xml. */
function staticPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(cfg) {
      outDir = cfg.build.outDir
    },
    closeBundle() {
      const indexPath = join(outDir, 'index.html')
      const html = readFileSync(indexPath, 'utf-8')

      // 404.html: GitHub Pages lo sirve para cualquier ruta desconocida y React Router la resuelve.
      writeFileSync(join(outDir, '404.html'), html)

      for (const t of tours) {
        const dir = join(outDir, 'tour', t.slug)
        mkdirSync(dir, { recursive: true })
        const url = siteUrl ? `${siteUrl}${base}tour/${t.slug}/`.replace(/([^:])\/{2,}/g, '$1/') : undefined
        writeFileSync(
          join(dir, 'index.html'),
          setMeta(html, {
            title: `${t.title} | ${site.name}`,
            description: t.shortDescription,
            url,
          }),
        )
      }

      const root = siteUrl ? `${siteUrl}${base}` : ''
      writeFileSync(
        join(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${root}sitemap.xml\n` : ''}`,
      )
      if (siteUrl) {
        const urls = [root, ...tours.map((t) => `${root}tour/${t.slug}/`)]
        writeFileSync(
          join(outDir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
            .map((u) => `  <url><loc>${u}</loc></url>`)
            .join('\n')}\n</urlset>\n`,
        )
      }
    },
  }
}

/** Sustituye marcadores en index.html (URL del sitio y metadatos de marca). */
function htmlVars(): Plugin {
  return {
    name: 'html-vars',
    transformIndexHtml(html) {
      const root = siteUrl ? `${siteUrl}${base}` : base
      return html
        .replaceAll('%SITE_NAME%', esc(site.name))
        .replaceAll('%SITE_TITLE%', esc(`${site.name} | Tours y experiencias en Cartagena de Indias`))
        .replaceAll('%SITE_DESCRIPTION%', esc(site.description))
        .replaceAll('%OG_IMAGE%', `${root}og-image.png`)
        .replaceAll('%CANONICAL%', root)
        .replaceAll('%THEME_COLOR%', site.colors.abyss)
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), htmlVars(), staticPages()],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return undefined
          if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id)) return 'react'
          if (/node_modules\/(motion|motion-dom|motion-utils|framer-motion)\//.test(id)) return 'motion'
          return undefined
        },
      },
    },
  },
})
