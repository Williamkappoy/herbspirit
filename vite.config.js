import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The Base44 sandbox forwards requests with the sandbox host name, which changes
// whenever the environment is recreated, so allow its wildcard only there.
// With BASE44_PREVIEW_MODE unset the allowlist stays at Vite's default.
const previewMode = process.env.BASE44_PREVIEW_MODE === '1'
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts:
      previewMode && sandboxDomain ? ['localhost', `.${sandboxDomain}`] : [],
  },
})
