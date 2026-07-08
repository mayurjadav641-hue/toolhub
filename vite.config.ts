import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  // GitHub Pages repository name
  base: '/toolhub/',

  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },

  build: {
    outDir: 'dist',
    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        text: path.resolve(__dirname, 'text-tools.html'),
        image: path.resolve(__dirname, 'image-tools.html'),
        pdf: path.resolve(__dirname, 'pdf-studio.html'),
        qr: path.resolve(__dirname, 'qr-tools.html'),
        dev: path.resolve(__dirname, 'dev-tools.html'),
        calculator: path.resolve(__dirname, 'calculator-tools.html'),
      },
    },
  },

  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
