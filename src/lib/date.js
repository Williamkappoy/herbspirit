const longDate = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})

const day = new Intl.DateTimeFormat('en-GB', { day: '2-digit' })

const month = new Intl.DateTimeFormat('en-GB', { month: 'short' })

const time = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

export const formatDay = (iso) => day.format(new Date(iso))

export const formatMonth = (iso) => month.format(new Date(iso)).toUpperCase()

export const formatLongDate = (iso) => longDate.format(new Date(iso))

export const formatTime = (iso) => time.format(new Date(iso))

export const formatPrice = (price) => (price === 0 ? 'Free' : `€${price}`)
