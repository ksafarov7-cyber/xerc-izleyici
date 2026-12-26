import { defineConfig } from 'vite'
import tailwind from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [tailwind()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  esbuild: { jsx: 'automatic' },
  build: {
    outDir: 'glass-assets',
    lib: { entry: 'src/tracker.jsx', formats: ['iife'], name: 'TrackerGlass', fileName: () => 'tracker.js', cssFileName: 'tracker' },
  },
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
})
