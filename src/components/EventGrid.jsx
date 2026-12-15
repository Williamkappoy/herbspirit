import EventCard from './EventCard.jsx'

export default function EventGrid({ events }) {
  return (
    <div className="event-grid">
      {events.map((event) => (
        <EventCard key={event.slug} event={event} />
      ))}
    </div>
  )
}
