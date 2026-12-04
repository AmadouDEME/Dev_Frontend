import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const pinguTarget = env.VITE_PINGU_API || 'http://localhost:4000'

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: pinguTarget,
          changeOrigin: true,
        },
        '/widget': {
          target: pinguTarget,
          changeOrigin: true,
        },
      },
    },
  }
})
