import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const apiMockPlugin = () => ({
  name: 'api-mock-plugin',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === '/api/contact' && req.method === 'POST') {
        res.setHeader('Content-Type', 'application/json')
        res.statusCode = 200
        res.end(JSON.stringify({ status: 'success' }))
        return
      }
      next()
    })
  }
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apiMockPlugin()],
})
