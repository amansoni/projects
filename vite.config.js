import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Served from https://amansoni.github.io/projects/
// Multi-page: each project gets its own folder with an index.html entry.
export default defineConfig({
  base: '/projects/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        aaos: resolve(__dirname, 'aaos/index.html'),
      },
    },
  },
})
