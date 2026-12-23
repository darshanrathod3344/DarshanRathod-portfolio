import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // relative paths, so it works on GitHub Pages
  build: { chunkSizeWarningLimit: 700 }, // the 3D library is one large file, loaded after the page
})
