import { useState } from 'react'
import './App.css'

const convertTimes = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null

  // The browser converts this same moment into each time zone.
  const format = (timeZone) => ({
    time: date.toLocaleTimeString('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
    }),
    date: date.toLocaleDateString('en-US', {
      timeZone,
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
  })

  return {
    gmt: format('Etc/GMT'),
    pacific: format('America/Los_Angeles'),
  }
}

function TimeZoneCard({ title, description, time, date, badgeLabel }) {
  return (
    <article className="timezone-card">
      <div className="timezone-card__heading">
        <div>
          <h2>{title}</h2>
          <p className="timezone-card__location">{description}</p>
        </div>
        <span className="timezone-card__badge">{badgeLabel}</span>
      </div>
      <p className="timezone-card__time">{time}</p>
      <p className="timezone-card__date">{date}</p>
    </article>
  )
}

function App() {
  const [localDateTime, setLocalDateTime] = useState('')
  const [convertedTimes, setConvertedTimes] = useState(null)
  const localTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone

  const convertSelectedTime = () => {
    setConvertedTimes(convertTimes(localDateTime))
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
              onChange={(event) => {
                setLocalDateTime(event.target.value)
                setConvertedTimes(null)
              }}
            />
            <button
              type="button"
              className="now-button"
              onClick={convertSelectedTime}
              disabled={!localDateTime}
            >
              Convert time
            </button>
          </div>
          <p className="input-hint">
            Based on your device’s local time zone.
          </p>
        </div>

        {convertedTimes && (
          <div className="results" aria-live="polite">
            <TimeZoneCard
              title="GMT"
              description="Greenwich"
              time={convertedTimes.gmt.time}
              date={convertedTimes.gmt.date}
              badgeLabel="GMT"
            />
            <TimeZoneCard
              title="Pacific Time"
              description="Los Angeles"
              time={convertedTimes.pacific.time}
              date={convertedTimes.pacific.date}
              badgeLabel="PT"
            />
          </div>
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
