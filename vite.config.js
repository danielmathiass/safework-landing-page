import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
export default defineConfig({
    resolve: {
        alias: { '@': decodeURIComponent(new URL('./src', import.meta.url).pathname) },
    },
    build: { outDir: 'dist/client' },
    optimizeDeps: { include: ['react', 'react-dom/client'] },
    plugins: [react(), tailwindcss()],
    server: {
        host: '0.0.0.0',
        allowedHosts: ['terminal.local'],
        warmup: { clientFiles: ['./src/main.tsx'] },
    },
    test: {
        environment: 'jsdom',
        setupFiles: ['./src/test/setup.ts'],
    },
});
