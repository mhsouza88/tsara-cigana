import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/tsara-cigana/',
  plugins: [react()],
  build: {
    rolldownOptions: {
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
  test: {
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['**/tests/**', '**/*.d.ts'],
      reporter: ['text', 'html', 'json-summary'],
      thresholds: { lines: 85, branches: 85, functions: 85, statements: 85 },
    },
  },
})
