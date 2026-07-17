import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: true, // Permite que Vite responda a cualquier host externo
    hmr: {
      clientPort: 443,  // Fuerza a la recarga en caliente a usar el puerto HTTPS del túnel
    }
  }
})