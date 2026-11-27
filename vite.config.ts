import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { projects } from './src/data/projects'

// GitHub Pages: user site (bikhe.github.io) lives at the root,
// a project site (bikhe/portfolio) lives under /portfolio/.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = repo === 'bikhe.github.io' ? '/' : repo ? `/${repo}/` : '/'

const ORIGIN = 'https://bikhe.github.io'
const root = base.replace(/\/$/, '')
const absolute = (path = '') => `${ORIGIN}${`${root}/${path}`.replace(/\/{2,}/g, '/')}`

const DEFAULT_DESCRIPTION =
  'Иван Бихе — backend-разработчик из Нижегородской области. Python, FastAPI, Django, PostgreSQL. Проекты, хакатоны и открытый код.'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * GitHub Pages serves real files, not SPA routes. Writing index.html for every
 * known route gives 200 responses and per-page meta instead of a 404 fallback.
 * Unknown paths still fall back to 404.html.
 */
function routePages(): Plugin {
  const routes = [
    { path: '', title: 'Иван Бихе — backend-разработчик', description: DEFAULT_DESCRIPTION },
    {
      path: 'archive',
      title: 'Архив — Иван Бихе',
      description:
        'Все публичные репозитории Ивана Бихе: Python, FastAPI, Django, Rust, Dart. Обновляется раз в сутки.',
    },
    {
      path: 'desktop',
      title: 'Рабочий стол — Иван Бихе',
      description: 'Пасхалка в стиле старого оконного менеджера: проекты, архив и контакты.',
    },
    ...projects.map((project) => ({
      path: `work/${project.slug}`,
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
    })),
  ]

  return {
    name: 'bikhe:route-pages',
    apply: 'build',
    closeBundle() {
      const dist = join(process.cwd(), 'dist')
      const template = readFileSync(join(dist, 'index.html'), 'utf8')

      for (const route of routes) {
        const title = escapeHtml(route.title)
        const description = escapeHtml(route.description)
        const url = escapeHtml(absolute(route.path))

        const html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
          .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`)
          .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
          .replace(
            /(<meta\s+property="og:image"\s+content=")[^"]*(")/,
            `$1${escapeHtml(absolute('og.png'))}$2`,
          )

        const file = join(dist, route.path, 'index.html')
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), routePages()],
  base,
  build: {
    target: 'es2022',
    cssCodeSplit: true,
  },
})
