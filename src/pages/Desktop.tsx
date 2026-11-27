import { Link } from 'react-router-dom'

const windows = [
  {
    title: 'work/',
    lines: ['Media Events', 'neighbourhood', 'letter'],
    note: 'три проекта, открыть в основном сайте',
    to: '/#work',
  },
  {
    title: 'whoami',
    lines: ['Иван Бихе', 'backend / Python / ML', '2 курс НГИЭУ'],
    note: 'коротко о себе',
    to: '/#about',
  },
  {
    title: 'archive/',
    lines: ['11 репозиториев', 'Python · Dart · Rust', 'обновляется раз в сутки'],
    note: 'весь код',
    to: '/archive',
  },
  {
    title: 'contact.txt',
    lines: ['@krnl64nt', 'bikhe.i676@gmail.com', 'github.com/bikhe'],
    note: 'написать',
    to: '/#contact',
  },
]

export function Desktop() {
  return (
    <div className="desktop">
      <div className="shell">
        <header className="page-head">
          <span className="page-kicker">~/desktop</span>
          <h1 className="page-title">Рабочий стол</h1>
          <p className="page-lead">
            Пасхалка. Окна не перетаскиваются — это всё-таки сайт, а не оконный менеджер.
          </p>
        </header>

        <div className="desktop-grid">
          {windows.map((window, index) => (
            <Link
              key={window.title}
              to={window.to}
              className="window"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <span className="window-bar">
                <span className="window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                {window.title}
              </span>
              <span className="window-body">
                {window.lines.map((line) => (
                  <span key={line} className="window-line">
                    <span className="dim">$</span> {line}
                  </span>
                ))}
              </span>
              <span className="window-note">{window.note} →</span>
            </Link>
          ))}
        </div>

        <Link to="/" className="back-link">
          ← вернуться в обычный сайт
        </Link>
      </div>
    </div>
  )
}
