import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    // MapLibre alone is about 1 MB (300 KB gzipped); that's expected.
    chunkSizeWarningLimit: 1200,
  },
});
