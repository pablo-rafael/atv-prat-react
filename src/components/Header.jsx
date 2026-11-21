import { useState } from 'react'
import { Button } from './Ui'

export default function Header({ links = [], ctaLabel = 'Comprar imgressos' }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#home" className="header__logo">DEEP HOUSE</a>

        <nav className={`header__nav ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
        </nav>

        <div className="header__actions">
          <Button size="sm" href="#tickets">{ctaLabel}</Button>
          <button
            type="button"
            className="header__menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label="Abrir menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  )
}
