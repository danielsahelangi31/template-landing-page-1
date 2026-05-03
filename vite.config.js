import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { ghPages } from 'vite-plugin-gh-pages'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    ghPages(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  base: '/template-landing-page-1'
})
