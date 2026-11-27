import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages: user site (bikhe.github.io) lives at the root,
// a project site (bikhe/portfolio) lives under /portfolio/.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = repo === 'bikhe.github.io' ? '/' : repo ? `/${repo}/` : '/'

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    target: 'es2022',
    cssCodeSplit: true,
  },
})
