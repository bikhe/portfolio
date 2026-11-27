import { readFile, writeFile, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const outFile = fileURLToPath(new URL('../src/data/archive.json', import.meta.url))
const DAY = 24 * 60 * 60 * 1000

const inCI = Boolean(process.env.CI)
const force = process.argv.includes('--force')
const recent = await stat(outFile)
  .then((s) => Date.now() - s.mtimeMs < DAY)
  .catch(() => false)
const fresh = !force && !inCI && recent

if (fresh) {
  console.log('[archive] snapshot is fresh, skipping fetch')
  process.exit(0)
}

try {
  const res = await fetch('https://api.github.com/users/bikhe/repos?per_page=100&sort=pushed', {
    headers: {
      'User-Agent': 'bikhe-portfolio-build',
      Accept: 'application/vnd.github+json',
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
  })
  if (!res.ok) throw new Error(`GitHub API ${res.status}`)

  const repos = await res.json()
  const snapshot = repos
    .filter((r) => !r.fork && r.name !== 'portfolio')
    .map((r) => ({
      name: r.name,
      description: r.description ?? '',
      language: r.language ?? '',
      stars: r.stargazers_count ?? 0,
      updated: r.pushed_at ?? r.updated_at,
      url: r.html_url,
    }))

  await writeFile(outFile, `${JSON.stringify(snapshot, null, 2)}\n`)
  console.log(`[archive] wrote ${snapshot.length} repos`)
} catch (error) {
  const fallback = await readFile(outFile, 'utf8').catch(() => null)
  if (fallback) {
    console.warn(`[archive] fetch failed (${error.message}), keeping existing snapshot`)
  } else {
    console.warn(`[archive] fetch failed (${error.message}), writing empty snapshot`)
    await writeFile(outFile, '[]\n')
  }
}
