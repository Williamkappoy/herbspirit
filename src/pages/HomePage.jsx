import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import EventGrid from '../components/EventGrid.jsx'
import { PinIcon, SearchIcon } from '../components/Icons.jsx'
import { categories, cities, events, getCategory } from '../data/events.js'

const sortOptions = [
  { value: 'soonest', label: 'Soonest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export default function HomePage() {
  const [params, setParams] = useSearchParams()

  const query = params.get('q') ?? ''
  const category = params.get('category') ?? 'all'
  const city = params.get('city') ?? 'all'
  const sort = params.get('sort') ?? 'soonest'

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    const isDefault = !value || value === 'all' || (key === 'sort' && value === 'soonest')
    if (isDefault) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const clearFilters = () => setParams(new URLSearchParams(), { replace: true })

  const hasFilters = Boolean(query) || category !== 'all' || city !== 'all'

  const visibleEvents = useMemo(() => {
    const needle = query.trim().toLowerCase()

    return events
      .filter((event) => {
        if (category !== 'all' && event.category !== category) return false
        if (city !== 'all' && event.city !== city) return false
        if (!needle) return true
        const haystack = [
          event.title,
          event.venue,
          event.city,
          getCategory(event.category).label,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(needle)
      })
      .sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price
        if (sort === 'price-desc') return b.price - a.price
        return new Date(a.date) - new Date(b.date)
      })
  }, [query, category, city, sort])

  const scrollToResults = () => {
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">
            <span className="dot" />
            {events.length} events this season
          </p>

          <h1 className="hero-title">
            Find something <span className="hl">worth going out</span> for.
          </h1>

          <p className="hero-sub">
            Concerts, talks, night markets and long lunches around Belgium. Filter by
            what you love, save the date, show up.
          </p>

          <form
            className="search-bar"
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              scrollToResults()
            }}
          >
            <label className="search-field">
              <SearchIcon />
              <input
                type="search"
                value={query}
                onChange={(event) => setParam('q', event.target.value)}
                placeholder="Search events, venues, cities"
                aria-label="Search events"
              />
            </label>

            <span className="search-divider" aria-hidden="true" />

            <label className="city-field">
              <PinIcon size={17} />
              <select
                value={city}
                onChange={(event) => setParam('city', event.target.value)}
                aria-label="Filter by city"
              >
                <option value="all">All cities</option>
                {cities.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="container filters" id="events">
        <div className="chip-row" role="group" aria-label="Filter by category">
          <button
            type="button"
            className="chip"
            aria-pressed={category === 'all'}
            onClick={() => setParam('category', 'all')}
          >
            All
          </button>
          {categories.map((option) => (
            <button
              key={option.id}
              type="button"
              className="chip"
              aria-pressed={category === option.id}
              onClick={() => setParam('category', option.id)}
              style={{ '--cat': option.color }}
            >
              <span className="dot" />
              {option.label}
            </button>
          ))}
        </div>

        <div className="results-bar">
          <p className="results-count">
            <strong>{visibleEvents.length}</strong>{' '}
            {visibleEvents.length === 1 ? 'event' : 'events'}
            {query ? ` for “${query}”` : ''}
          </p>

          <div className="results-actions">
            {hasFilters && (
              <button type="button" className="link-btn" onClick={clearFilters}>
                Clear filters
              </button>
            )}
            <label className="sort">
              Sort by
              <select value={sort} onChange={(event) => setParam('sort', event.target.value)}>
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {visibleEvents.length > 0 ? (
          <EventGrid events={visibleEvents} />
        ) : (
          <div className="empty">
            <h2>Nothing matches that yet</h2>
            <p>Try another category, a different city, or a shorter search.</p>
            <button type="button" className="btn btn-ghost" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}
      </section>
    </>
  )
}
