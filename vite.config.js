import { defineConfig } from 'vite';
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/artic-explorer/' : '/',
  server: { host: '127.0.0.1', port: 4173 },
  preview: { host: '127.0.0.1', port: 4176, strictPort: true },
}));
