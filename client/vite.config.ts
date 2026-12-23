import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/web_project_around_full/' : '/',
  plugins: [react()],
  server: {
    port: 3000,
  },
})
