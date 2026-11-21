import { useEffect, useState } from 'react'
import { SocialLinks } from './Ui'


export function Countdown({ target }) {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const diff = Math.max(0, new Date(target).getTime() - now)
  const parts = [
    ['Dias', Math.floor(diff / 86400000)],
    ['Horas', Math.floor(diff / 3600000) % 24],
    ['Min', Math.floor(diff / 60000) % 60],
    ['Seg', Math.floor(diff / 1000) % 60],
  ]

  return (
    <div className="countdown">
      {parts.map(([label, value]) => (
        <div key={label}>
          <strong>{value}</strong>
          <small>{label}</small>
        </div>
      ))}
    </div>
  )
}

export default function Hero({ title, ghostText, email, social = [], event, image }) {
  const photo = image && { backgroundImage: `linear-gradient(rgba(12,27,77,.55), rgba(12,27,77,.75)), ${image}` }

  return (
    <section className="hero" id="home" style={photo}>
      <div className="container hero__top">
        <span>{email}</span>
        <SocialLinks items={social} />
      </div>

      <div className="hero__content">
        <h1 className="hero__title">{title}</h1>
        <span className="hero__ghost" aria-hidden="true">{ghostText}</span>
      </div>

      <div className="event-bar">
        <div className="event-bar__date-countdown">
          <div className="event-bar__date">
            <strong>{event.day}</strong>
            <span>{event.month}<br />{event.time}</span>
          </div>
          <Countdown target={event.target} />
        </div>
        <div className="event-bar__info">
          <h3>{event.name}</h3>
          <p>{event.place}</p>
        </div>
      </div>
    </section>
  )
}
