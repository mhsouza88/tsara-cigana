import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/tsara-cigana/',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: ['index.html', 'pt-br/index.html'],
      output: {
        codeSplitting: {
          groups: [
            { name: 'material', test: /node_modules\/(@mui|@emotion)\// },
          ],
        },
      },
    },
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: { environment: 'jsdom' },
})
