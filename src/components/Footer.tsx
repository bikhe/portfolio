import { Link } from 'react-router-dom'
import { profile } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-row">
        <span>© 2026 {profile.name}</span>
        <span className="footer-mid">React · Vite · ни одного трекера</span>
        <div className="footer-links">
          <Link to="/desktop">desktop</Link>
          <a href={profile.contacts[1].href} target="_blank" rel="noopener noreferrer">
            github
          </a>
        </div>
      </div>
    </footer>
  )
}
