import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { SparkIcon } from './Icons.jsx'

const links = [
  { label: 'All events', to: '/', category: null },
  { label: 'Music', to: '/?category=music', category: 'music' },
  { label: 'Tech', to: '/?category=tech', category: 'tech' },
  { label: 'Food', to: '/?category=food', category: 'food' },
]

export default function SiteHeader() {
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  const activeCategory = pathname === '/' ? (params.get('category') ?? null) : undefined

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <SparkIcon size={15} />
          </span>
          Eventide
        </Link>

        <nav className="header-nav" aria-label="Event categories">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={
                activeCategory === link.category ? 'nav-link is-active' : 'nav-link'
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
