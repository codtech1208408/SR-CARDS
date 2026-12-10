import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 8081,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'https://makemyid.shop',
        changeOrigin: true,
        secure: false,
      },
      '/images': {
        target: 'https://makemyid.shop',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
