
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],

    // Keep the Matrix WASM package out of Vite's dependency pre-bundling.
    // Its wasm binary is loaded relative to import.meta.url by the package,
    // and the optimizer currently rewrites that URL to a missing deps/pkg path.
    optimizeDeps: {
      exclude: ['@matrix-org/matrix-sdk-crypto-wasm'],
    },
    base: './',

    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});

