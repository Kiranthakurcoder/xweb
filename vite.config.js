import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/',  // 👈 Ye add kar de Netlify ke liye zaroori hai
  plugins: [
    react(),
    tailwindcss(),
  ],
})
