/// <reference types="vitest" />
import { build, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/my-fd-manager/',
  plugins: [react(),
  VitePWA({
    registerType: 'autoUpdate',
    injectRegister: 'inline',
    // Isko true rakhne se manifest file auto-generate ho jayegi
    includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
    devOptions: {
      enabled: true
    },
    manifest: {
      short_name: "FD Manager",
      name: "Mummy's FD Reminder App",
      theme_color: "#059669",
      background_color: "#f8fafc",
      display: "standalone",
      orientation: "portrait",
      start_url: ".",
      scope: './',
      icons: [
        {
          src: 'icon-192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: 'icon-512.png',
          sizes: '512x512',
          type: 'image/png'
        }
      ]
    }
  })
  ],
  server: {
    host: true,
    port: 5173
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/tests/setup.ts',
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/src/tests/e2e/**', // Agar aapne saare playwright tests e2e folder me rakhe hain
      '**/*.spec.ts'          // Agar playwright tests ka extension .spec.ts hai
    ],
  }
});

