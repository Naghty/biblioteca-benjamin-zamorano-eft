import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import istanbul from 'vite-plugin-istanbul'

export default defineConfig({
  base: '/biblioteca-benjamin-zamorano-PFY2202/',
  plugins: [
    react(),
    tailwindcss(),
    istanbul({
      include: 'src/*',
      exclude: ['node_modules', '**/*.test.*', 'src/setupTests.js', 'src/test-utils.jsx', 'src/mocks/server.js'],
      extension: ['.js', '.jsx'],
      requireEnv: true,
    }),
  ],
  server: { port: 5173, strictPort: true },
})
