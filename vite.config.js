import { defineConfig } from 'vite';

// Use relative base so the build works when deployed under any subpath
// (Itch.io HTML5 iframe, GitHub Pages, Netlify drag-and-drop, etc.).
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
  server: {
    port: 5173,
    host: true,
  },
});
