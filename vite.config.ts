import { defineConfig } from 'vite';
import { resolve } from 'path';
// Website at /, game at /play/. Built into docs/ so GitHub Pages can serve the main branch directly.
export default defineConfig({ base: './', build: { outDir: 'docs', emptyOutDir: true, target: 'es2022', chunkSizeWarningLimit: 1500, rollupOptions: { input: { site: resolve(__dirname, 'index.html'), play: resolve(__dirname, 'play/index.html') } } } });
