import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

// Apenas configurações públicas são incorporadas ao frontend. Nunca inclua segredos.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const publicConfig = Object.fromEntries(
    ['BLOG_SOURCE', 'CONSULTATION_PRICE', 'SITE_INDEXABLE', 'SITE_URL'].map(
      (key) => [key, env[key] ?? ''],
    ),
  )
  return {
    plugins: [vue()],
    define: {
      __PETRONE_ENV__: JSON.stringify(publicConfig),
      __COPYRIGHT_YEAR__: JSON.stringify(new Date().getFullYear()),
    },
    build: { target: 'es2020' },
    server: { port: 4173, strictPort: true },
  }
})
