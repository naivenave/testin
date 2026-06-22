/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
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

