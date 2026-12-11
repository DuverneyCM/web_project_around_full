import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/web_project_around_react/',
  plugins: [react()],
  server: {
    port: 3000,
  },
})
