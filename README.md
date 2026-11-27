# bikhe — портфолио

Персональный сайт: кейсы, хакатоны, стек и архив репозиториев.

**Стек:** React 19 · TypeScript · Vite · React Router · Motion · Lenis · CSS (без UI-библиотек).

## Локально

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # tsc + vite build + 404.html
npm run preview
npm run lint
```

## Как устроено

```
src/
  components/     HUD, boot-оверлей, ASCII-сцена, магнитные кнопки
  pages/          Home, Work (кейс), Archive, Desktop (пасхалка), 404
  data/           контент: проекты, стек, достижения, снапшот архива
  lib/            Lenis, scroll-менеджер
  styles/         токены, база, layout, страницы
scripts/
  fetch-archive.mjs   снапшот GitHub-репозиториев (кэш 24 ч)
  postbuild.mjs       dist/404.html + .nojekyll
.github/workflows/
  deploy.yml          сборка и деплой на GitHub Pages + суточный крон
```

### Архив

`src/data/archive.json` — снапшот публичных репозиториев. Обновляется на сборке
(`prebuild` → `scripts/fetch-archive.mjs`), в CI — раз в сутки по крону.
Если GitHub API недоступен, используется последний снапшот.

### Роутинг на GitHub Pages

GitHub Pages не умеет SPA-fallback, поэтому `postbuild` копирует `index.html`
в `404.html`. Прямой заход на `/work/letter` отдаёт 404-статус, но приложение
рендерится по тому же URL.

### Базовый путь

`vite.config.ts` вычисляет `base` из `GITHUB_REPOSITORY`:

- репозиторий `bikhe.github.io` → сайт в корне (`/`);
- любой другой репозиторий → `/<repo>/`.

Локально `base` всегда `/`.

## Деплой

1. Settings → Pages → **Source: GitHub Actions**.
2. Push в `main` — workflow соберёт и выложит сайт.
3. Если репозиторий переименован в `bikhe.github.io`, сайт будет на
   `https://bikhe.github.io/`, иначе — на `https://bikhe.github.io/portfolio/`.

## Доступность и производительность

- `prefers-reduced-motion`: без boot-экрана, Lenis и анимаций появления.
- ASCII-сцена — canvas2d, пауза вне вьюпорта, DPR ≤ 2, ~40 fps.
- На тач-устройствах нативный скролл.
- Без аналитики и трекеров.
