export const profile = {
  name: 'Иван Бихе',
  handle: 'bikhe',
  role: 'Backend-разработчик',
  headline: 'Строю бэкенд, который не разваливается от первого наплыва пользователей.',
  intro:
    'Python, FastAPI и Django. Довожу проекты целиком: API, базы, очереди, Docker и фронт, когда его некому сделать.',
  location: 'Нижегородская обл.',
  status: 'открыт к стажировкам',
  education: 'НГИЭУ · 09.03.01 · 2 курс',
  contacts: [
    { label: 'telegram', handle: '@krnl64nt', href: 'https://t.me/krnl64nt' },
    { label: 'github', handle: 'bikhe', href: 'https://github.com/bikhe' },
    { label: 'email', handle: 'bikhe.i676@gmail.com', href: 'mailto:bikhe.i676@gmail.com' },
    { label: 'vk', handle: 'kernel64dll', href: 'https://vk.com/kernel64dll' },
  ],
}

export type StackItem = { name: string; project?: string }

export const stack: { title: string; note: string; items: StackItem[] }[] = [
  {
    title: 'Backend',
    note: 'основное',
    items: [
      { name: 'Python' },
      { name: 'FastAPI', project: 'neighbourhood' },
      { name: 'Django REST', project: 'media-events' },
      { name: 'PostgreSQL', project: 'media-events' },
      { name: 'Redis', project: 'media-events' },
      { name: 'Celery', project: 'media-events' },
    ],
  },
  {
    title: 'Frontend',
    note: 'когда надо',
    items: [
      { name: 'TypeScript', project: 'media-events' },
      { name: 'React', project: 'media-events' },
      { name: 'Flutter / Dart', project: 'neighbourhood' },
    ],
  },
  {
    title: 'Инфраструктура',
    note: 'чтобы работало',
    items: [
      { name: 'Docker', project: 'media-events' },
      { name: 'Nginx', project: 'media-events' },
      { name: 'Linux' },
      { name: 'Git / GitHub' },
      { name: 'CI/CD' },
    ],
  },
  {
    title: 'Разбираюсь',
    note: 'в процессе',
    items: [{ name: 'ML' }, { name: 'Rust', project: 'letter' }],
  },
]

export const marquee = [
  'Python',
  'FastAPI',
  'Django',
  'PostgreSQL',
  'Redis',
  'Celery',
  'Docker',
  'Nginx',
  'TypeScript',
  'React',
  'Flutter',
  'Rust',
  'Linux',
]

export type Achievement = {
  year: string
  title: string
  result: string
  detail: string
}

export const achievements: Achievement[] = [
  {
    year: '2026',
    title: 'УниверЛига',
    result: '4 место',
    detail: 'Продуктовое программирование · Красноярск · проект feedbackhub, почти весь код мой',
  },
  {
    year: '2026',
    title: 'RuCode',
    result: 'очный этап',
    detail: 'Алгоритмическое программирование · Школа 21, Нижний Новгород · 18 октября',
  },
  {
    year: '2026',
    title: 'ЛЦТ',
    result: 'участник',
    detail: 'Лидеры цифровой трансформации · треки Beeline и ФСП · backend · Москва',
  },
  {
    year: '2025—2029',
    title: 'НГИЭУ',
    result: '2 курс',
    detail: '09.03.01 «Информатика и вычислительная техника» · профиль «Анализ данных и машинное обучение»',
  },
]

export type TimelineItem = { period: string; title: string; text: string }

export const timeline: TimelineItem[] = [
  {
    period: '2025',
    title: 'НГИЭУ, 09.03.01',
    text: 'Поступил на «Анализ данных и машинное обучение». Параллельно начал писать бэкенд.',
  },
  {
    period: '2025.12',
    title: 'neighbourhood',
    text: 'Первый продукт целиком: FastAPI-сервер и Flutter-клиент для соседей в общежитии.',
  },
  {
    period: '2026.04',
    title: 'Media Events',
    text: 'Система для медиацентра вуза: заявки, склад, роли, очереди, Docker. Полгода работы.',
  },
  {
    period: '2026.10',
    title: 'letter, RuCode, ЛЦТ',
    text: 'Портирование редактора на Rust и два хакатона подряд — алгоритмика и продуктовые треки.',
  },
  {
    period: '2026.11',
    title: 'solana-assistant',
    text: 'Голосовой ассистент с локальным wake word и LLM по API. В активной разработке.',
  },
]

export const about = [
  'Учусь на втором курсе НГИЭУ по профилю «Анализ данных и машинное обучение». Бэкенд пишу с 2025 года — от маленького FastAPI-сервиса до системы, которая живёт в Docker за Nginx.',
  'Мне интересно не «сделать CRUD», а понять, как система работает целиком: как устроены данные, что происходит с очередью, почему интерфейс врёт и где оно упадёт первым. Поэтому в проектах я обычно оказываюсь и на бэкенде, и на фронте, и в деплое.',
  'Люблю задачи, где нужно разобраться в чужом коде и не сломать то, что уже работает. В свободное время читаю исходники проектов, которые мне нравятся, и повторяю их решения у себя.',
]
