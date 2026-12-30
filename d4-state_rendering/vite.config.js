import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// 1> tailwindcss plugin is not needed in vite.config.js, it should be configured in tailwind.config.js instead
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // 2> add tailwind using comma
  plugins: [react(), tailwindcss()],
})

