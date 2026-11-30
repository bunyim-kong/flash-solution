import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { API_PROXY_TARGET } = loadEnv(mode, process.cwd(), '')
  const proxy = {
    '/api': {
      target: API_PROXY_TARGET || 'http://localhost:8080',
      // Send the target hostname so Nginx can select the backend virtual host.
      changeOrigin: true,
    },
  }
  return { plugins: [react()], server: { proxy }, preview: { proxy } }
})
