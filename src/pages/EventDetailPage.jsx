import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import EventGrid from '../components/EventGrid.jsx'
import {
  CalendarIcon,
  CheckIcon,
  LinkIcon,
  PinIcon,
  TicketIcon,
} from '../components/Icons.jsx'
import { events, getCategory, getEventBySlug } from '../data/events.js'
import { formatLongDate, formatPrice, formatTime } from '../lib/date.js'

export default function EventDetailPage() {
  const { slug } = useParams()
  const event = getEventBySlug(slug)
  const [copyState, setCopyState] = useState('')

  if (!event) {
    return (
      <section className="container notfound">
        <h1>That event has wrapped up</h1>
        <p>We could not find an event at this address.</p>
        <Link to="/" className="btn btn-primary">
          Browse all events
        </Link>
      </section>
    )
  }

  const category = getCategory(event.category)
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${event.venue}, ${event.address}, ${event.city}`,
  )}`

  const related = events
    .filter((item) => item.slug !== event.slug)
    .sort((a, b) => {
      const sameA = a.category === event.category ? 0 : 1
      const sameB = b.category === event.category ? 0 : 1
      return sameA - sameB || new Date(a.date) - new Date(b.date)
    })
    .slice(0, 3)

  const copyLink = async () => {
    const url = window.location.href
    let copied = false

    try {
      await navigator.clipboard.writeText(url)
      copied = true
    } catch {
      // Clipboard API blocked (permissions or insecure context): fall back.
      const field = document.createElement('textarea')
      field.value = url
      field.setAttribute('readonly', '')
      field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none'
      document.body.appendChild(field)
      field.select()
      copied = document.execCommand('copy')
      document.body.removeChild(field)
    }

    setCopyState(copied ? 'copied' : 'error')
    window.setTimeout(() => setCopyState(''), 2000)
  }

  const copyLabel =
    copyState === 'copied'
      ? 'Link copied'
      : copyState === 'error'
        ? 'Copy failed'
        : 'Copy event link'

  return (
    <article className="container detail">
      <Link to="/" className="back-link">
        ← All events
      </Link>

      <header className="detail-head">
        <p className="card-cat" style={{ '--cat': category.color }}>
          <span className="dot" />
          {category.label}
        </p>

        <h1 className="detail-title">{event.title}</h1>
      </header>

      <div className="detail-media">
        <img src={event.image} alt={`${event.title} in ${event.city}`} />
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          <ul className="detail-facts">
            <li>
              <CalendarIcon />
              <span>
                {formatLongDate(event.date)} · {formatTime(event.date)}
              </span>
            </li>
            <li>
              <PinIcon />
              <span>
                {event.venue}
                <small>
                  {event.address}, {event.city}
                </small>
              </span>
            </li>
            <li>
              <TicketIcon />
              <span>{event.price === 0 ? 'Free entry' : `${formatPrice(event.price)} per person`}</span>
            </li>
          </ul>

          <div className="prose">
            {event.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h2 className="detail-section-title">What to expect</h2>
          <ul className="highlights">
            {event.highlights.map((highlight) => (
              <li key={highlight}>
                <CheckIcon />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <aside className="ticket-card">
          <p className="ticket-price">
            {event.price === 0 ? 'Free' : formatPrice(event.price)}
            {event.price > 0 && <span> per person</span>}
          </p>
          <p className="ticket-note">
            {event.price === 0
              ? 'No ticket needed — just show up.'
              : 'Pay at the door or reserve a spot in advance.'}
          </p>

          <a
            className="btn btn-primary btn-block"
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Get directions
          </a>
          <button type="button" className="btn btn-ghost btn-block" onClick={copyLink}>
            <LinkIcon />
            {copyLabel}
          </button>

          <div className="ticket-org">
            <p className="ticket-org-label">Hosted by</p>
            <p className="ticket-org-name">{event.organizer.name}</p>
            <p className="ticket-org-blurb">{event.organizer.blurb}</p>
          </div>
        </aside>
      </div>

      <section className="related">
        <h2>More like this</h2>
        <EventGrid events={related} />
      </section>
    </article>
  )
}
