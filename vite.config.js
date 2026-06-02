import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    watch: {},
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'assets/js/main.js'),
        profile: resolve(__dirname, 'assets/js/app.jsx'),
      },
      output: {
        dir: 'assets/js/build/',
        entryFileNames: '[name].bundle.js',
        assetFileNames: 'styles/vendor.bundle[extname]',
        chunkFileNames: 'vendor.bundle.js',
        manualChunks(id) {

          if (
            id.includes('node_modules') ||
            id.includes('assets/js/components/')
          ) {
            return 'vendor'; // All libraries go into vendor.bundle.js
          }
        },
        format: 'es',
      },
    },
    minify: false,
  },
});
