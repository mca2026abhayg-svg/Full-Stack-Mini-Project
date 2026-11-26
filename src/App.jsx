import { useState } from 'react'
import './App.css'

const localInputValue = (date) => {
  const pad = (value) => String(value).padStart(2, '0')

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

const formatTimeZone = (date, timeZone) => {
  const dateLabel = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date)

  const timeParts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).formatToParts(date)

  return {
    date: dateLabel,
    time: timeParts
      .filter(({ type }) => type !== 'timeZoneName')
      .map(({ value }) => value)
      .join(''),
    zone: timeParts.find(({ type }) => type === 'timeZoneName')?.value,
  }
}

function TimeZoneCard({ title, description, timeZone, date, accent, badgeLabel }) {
  const formatted = formatTimeZone(date, timeZone)

  return (
    <article className={`timezone-card timezone-card--${accent}`}>
      <div className="timezone-card__heading">
        <div>
          <h2>{title}</h2>
          <p className="timezone-card__location">{description}</p>
        </div>
        <span className="timezone-card__badge">{badgeLabel ?? formatted.zone}</span>
      </div>
      <p className="timezone-card__time">{formatted.time}</p>
      <p className="timezone-card__date">{formatted.date}</p>
    </article>
  )
}

function App() {
  const [localDateTime, setLocalDateTime] = useState(() =>
    localInputValue(new Date()),
  )
  const localTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const selectedDate = localDateTime ? new Date(localDateTime) : null
  const hasValidDate = selectedDate && !Number.isNaN(selectedDate.getTime())

  const setCurrentTime = () => {
    setLocalDateTime(localInputValue(new Date()))
  }

  return (
    <main className="page-shell">
      <section className="converter" aria-labelledby="page-title">
        <header className="converter__header">
          <p className="eyebrow">TIME ZONE CONVERTER</p>
          <h1 id="page-title">Time zone converter</h1>
          <p className="intro">
            See your local time in GMT and Pacific Time.
          </p>
        </header>

        <div className="input-panel">
          <div className="input-panel__label-row">
            <label htmlFor="local-date-time">Local date and time</label>
            <span className="local-zone">{localTimeZone}</span>
          </div>
          <div className="input-panel__controls">
            <input
              id="local-date-time"
              type="datetime-local"
              value={localDateTime}
              onChange={(event) => setLocalDateTime(event.target.value)}
            />
            <button type="button" className="now-button" onClick={setCurrentTime}>
              Use now
            </button>
          </div>
          <p className="input-hint">
            Based on your device’s local time zone.
          </p>
        </div>

        {hasValidDate ? (
          <div className="results" aria-live="polite">
            <TimeZoneCard
              title="GMT"
              description="Greenwich"
              timeZone="Etc/GMT"
              date={selectedDate}
              accent="neutral"
              badgeLabel="GMT"
            />
            <TimeZoneCard
              title="Pacific Time"
              description="Los Angeles"
              timeZone="America/Los_Angeles"
              date={selectedDate}
              accent="neutral"
            />
          </div>
        ) : (
          <p className="empty-state">Choose a date and time to see the result.</p>
        )}

        <footer className="converter__footer">
          <p>
            Pacific Time adjusts between PST and PDT automatically.
          </p>
        </footer>
      </section>
    </main>
  )
}

export default App
