import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        tailwindcss(),
    ],
    server: {
        // TailPress busca el servidor de desarrollo en este puerto.
        port: 3000,
        strictPort: true,
        origin: 'http://localhost:3000',
        // Permite que el sitio local (localhost o un dominio .test) cargue los scripts.
        cors: {
            origin: /^https?:\/\/(?:(?:[a-z0-9-]+\.)*(?:localhost|test)|127\.0\.0\.1)(?::\d+)?$/,
        },
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        manifest: true,
        rollupOptions: {
            input: {
                app:    'resources/css/app.css',
                js:     'resources/js/app.js',
                editor: 'resources/css/editor-style.css',
            },
        },
    },
});
