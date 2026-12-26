import { defineConfig } from 'vite'
import tailwind from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync } from 'node:fs'

function embedTracker() {
  return {
    name: 'embed-tracker',
    writeBundle({ dir }) {
      const page = new URL('./index.html', import.meta.url)
      let html = readFileSync(page, 'utf8')
      for (const [tag, file] of [['style', 'tracker.css'], ['script', 'tracker.js']]) {
        const contents = readFileSync(dir + '/' + file, 'utf8').replace(/<\/script/gi, '<\\/script')
        const block = new RegExp('<' + tag + ' data-tracker-bundle>[\\s\\S]*?</' + tag + '>')
        if (!block.test(html)) throw new Error('Missing tracker ' + tag + ' block')
        html = html.replace(block, () => '<' + tag + ' data-tracker-bundle>' + contents + '</' + tag + '>')
      }
      writeFileSync(page, html)
    },
  }
}

export default defineConfig({
  plugins: [tailwind(), embedTracker()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  esbuild: { jsx: 'automatic' },
  build: {
    outDir: 'glass-assets',
    lib: { entry: 'src/tracker.jsx', formats: ['iife'], name: 'TrackerGlass', fileName: () => 'tracker.js', cssFileName: 'tracker' },
  },
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
})
