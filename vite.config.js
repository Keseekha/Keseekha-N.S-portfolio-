import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Using a relative base path ('./') ensures assets and routes resolve properly
// on GitHub Pages regardless of whether the site is hosted at a repository
// subpath (https://<user>.github.io/<repo>/) or a custom domain.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
