import { Link } from 'react-router-dom'
import { formatDay, formatLongDate, formatMonth, formatPrice } from '../lib/date.js'
import { getCategory } from '../data/events.js'
import { ArrowIcon, CalendarIcon, PinIcon } from './Icons.jsx'

export default function EventCard({ event }) {
  const category = getCategory(event.category)

  return (
    <article className="event-card">
      <Link
        to={`/events/${event.slug}`}
        className="card-media"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img src={event.image} alt="" loading="lazy" />
        <span className="date-badge">
          <span className="d">{formatDay(event.date)}</span>
          <span className="m">{formatMonth(event.date)}</span>
        </span>
        {event.price === 0 && <span className="free-badge">Free</span>}
      </Link>

      <div className="card-body">
        <p className="card-cat" style={{ '--cat': category.color }}>
          <span className="dot" />
          {category.label}
        </p>

        <h3 className="card-title">
          <Link to={`/events/${event.slug}`}>{event.title}</Link>
        </h3>

        <p className="card-meta">
          <CalendarIcon size={15} />
          {formatLongDate(event.date)}
        </p>
        <p className="card-meta">
          <PinIcon size={15} />
          {event.venue}, {event.city}
        </p>

        <div className="card-foot">
          <span className="price">
            {event.price === 0 ? 'Free entry' : formatPrice(event.price)}
          </span>
          <span className="card-arrow" aria-hidden="true">
            <ArrowIcon size={15} />
          </span>
        </div>
      </div>
    </article>
  )
}
