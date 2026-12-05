import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

// Sitio multipágina: cada ruta tiene su propio HTML (SEO y rutas directas en Apache sin reescrituras).
const page = (p: string) => resolve(import.meta.dirname, p)

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        inicio: page('index.html'),
        servicios: page('servicios/index.html'),
        portafolio: page('portafolio/index.html'),
        nosotros: page('nosotros/index.html'),
        contacto: page('contacto/index.html'),
      },
    },
  },
})
