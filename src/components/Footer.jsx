import { useState } from 'react'
import { Button } from './Ui'

const icons = {
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><polyline points="3 7 12 13 21 7" /></>,
  address: <><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
}

export function ContactItem({ icon, label, children }) {
  return (
    <div className="contact-item">
      <span className="contact-item__icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icons[icon]}
        </svg>
      </span>
      <div>
        <strong>{label}</strong>
        <p>{children}</p>
      </div>
    </div>
  )
}

export default function Footer({ contacts = [], gallery = [], links = [], copyright }) {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <footer id="contact" className="footer">
      <div className="footer__contacts">
        <div className="container footer__contacts-grid">
          {contacts.map((c) => (
            <ContactItem key={c.id} icon={c.icon} label={c.label}>{c.value}</ContactItem>
          ))}
        </div>
      </div>

      <div className="container footer__gallery">
        {gallery.map((background, i) => (
          <span key={i} style={{ background }} />
        ))}
      </div>

      <div className="container footer__newsletter">
        <h3>Inscreva-se na nossa Newsletter</h3>
        <p>Inscreva-se em nossa para receber atualizações esobre o festival.</p>

        {sent ? (
          <p className="footer__thanks">Obrigado! Você está inscrito.</p>
        ) : (
          <form className="footer__form" onSubmit={handleSubmit}>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Button type="submit" size="sm">Enviar</Button>
          </form>
        )}

        <ul className="footer__links">
          {links.map((link) => (
            <li key={link}><a href="#home">{link}</a></li>
          ))}
        </ul>
      </div>

      <p className="footer__copy">{copyright}</p>
    </footer>
  )
}
