import { copyFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)

// GitHub Pages serves 404.html for unknown paths. Serving a copy of the SPA
// shell there lets BrowserRouter render deep links like /work/letter.
await copyFile(new URL('index.html', dist), new URL('404.html', dist))
await writeFile(new URL('.nojekyll', dist), '')
console.log('[postbuild] wrote 404.html and .nojekyll')
