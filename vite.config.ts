import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { imagetools } from 'vite-imagetools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), imagetools({ removeMetadata: true }), reactRouter()],
  build: {
    // Inline nothing large; keep CSS in a single file so it can be preloaded.
    cssCodeSplit: false,
  },
})
