import { defineConfig } from 'vite';
import { resolve } from 'path';
import { renameSync } from 'fs';
// site.html is the website, play/game.html is the game. Both are built into docs/ as index.html files.
// The index.html files at the top of the repo only forward to docs/, so GitHub Pages works
// whether it publishes the main branch from "/" or from "/docs".
export default defineConfig({
  base: './', build: { outDir: 'docs', emptyOutDir: true, target: 'es2022', chunkSizeWarningLimit: 1500, rollupOptions: { input: { site: resolve(__dirname, 'site.html'), play: resolve(__dirname, 'play/game.html') } } },
  plugins: [{ name: 'index-names', apply: 'build', closeBundle() { renameSync('docs/site.html', 'docs/index.html'); renameSync('docs/play/game.html', 'docs/play/index.html'); } }],
});
