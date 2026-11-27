import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="notfound">
      <div className="shell">
        <p className="notfound-code">404</p>
        <p className="notfound-line">
          <span className="dim">bikhe@portfolio:~$</span> cd /эта/страница
        </p>
        <p className="notfound-line">no such file or directory</p>
        <h1 className="notfound-title">Такой страницы нет.</h1>
        <p className="notfound-text">
          Возможно, ссылка устарела. Зато проекты на месте.
        </p>
        <div className="notfound-actions">
          <Link to="/" className="btn btn-primary">
            на главную
          </Link>
          <Link to="/archive" className="btn btn-ghost">
            архив
          </Link>
        </div>
      </div>
    </div>
  )
}
