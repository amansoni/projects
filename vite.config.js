import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://amansoni.github.io/projects/
export default defineConfig({
  base: '/projects/',
  plugins: [react()],
})
