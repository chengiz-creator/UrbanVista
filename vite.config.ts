import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

// htteps://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    optimizeDeps: {
        exclude: ['lucid-react'],
    },
});