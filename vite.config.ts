import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig(({ command }) => {
    const isLib = command === 'build';

    return {
        plugins: [react()],
        build: isLib ? {
            lib: {
                entry: resolve(__dirname, 'src/index.ts'),
                name: 'ModuSnapUIKit',
                fileName: 'index',
                formats: ['es', 'cjs'],
            },
            rollupOptions: {
                external: [
                    'react',
                    'react-dom',
                    'react/jsx-runtime',
                    'framer-motion',
                    'lucide-react',
                    'zustand',
                    '@xyflow/react'
                ],
                output: [
                    {
                        format: 'es',
                        entryFileNames: 'index.mjs',
                        banner: '"use client";',
                        globals: {
                            react: 'React',
                            'react-dom': 'ReactDOM',
                            'react/jsx-runtime': 'jsxRuntime',
                        },
                    },
                    {
                        format: 'cjs',
                        entryFileNames: 'index.js',
                        globals: {
                            react: 'React',
                            'react-dom': 'ReactDOM',
                            'react/jsx-runtime': 'jsxRuntime',
                        },
                    },
                ],
            },
        } : {},
        server: {
            port: 3005,
            fs: {
                // Allow serving files from one level up to the project root
                allow: ['..']
            }
        },
    };
});
