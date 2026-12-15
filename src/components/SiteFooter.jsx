import { Link } from 'react-router-dom'
import { SparkIcon } from './Icons.jsx'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link to="/" className="brand brand-small">
          <span className="brand-mark">
            <SparkIcon size={13} />
          </span>
          Eventide
        </Link>

        <nav className="footer-links" aria-label="Footer">
          <Link to="/">All events</Link>
          <Link to="/?category=music">Music</Link>
          <Link to="/?category=food">Food &amp; drink</Link>
        </nav>

        <p className="footer-note">
          © {new Date().getFullYear()} Eventide — sample event listings.
        </p>
      </div>
    </footer>
  )
}
