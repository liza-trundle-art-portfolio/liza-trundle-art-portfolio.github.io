import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import pictureSizes from './picture-sizes.js'

export default defineConfig({
  plugins: [react(), pictureSizes()],
  base: './',
  publicDir: 'static',
  build: { outDir: 'public', emptyOutDir: true },
})
