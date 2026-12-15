import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="container notfound">
      <h1>This page went home early</h1>
      <p>The link may be old, or the event has already happened.</p>
      <Link to="/" className="btn btn-primary">
        Browse all events
      </Link>
    </section>
  )
}
