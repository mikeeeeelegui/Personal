import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { seoPlugin } from './seo.plugin.ts'

const root = import.meta.dirname

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        privacidad: resolve(root, 'politica-de-privacidad/index.html'),
        datos: resolve(root, 'tratamiento-de-datos/index.html'),
      },
    },
  },
})
