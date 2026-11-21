export function Button({ children, variant = 'primary', size = 'md', href, onClick, type = 'button' }) {
  const className = `btn btn--${variant} btn--${size}`

  if (href) {
    return <a className={className} href={href}>{children}</a>
  }
  return (
    <button type={type} className={className} onClick={onClick}>
      {children}
    </button>
  )
}

export function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>
}

// Destaca as palavras
export function HighlightedText({ text, words = [] }) {
  if (!words.length) return <>{text}</>

  const escape = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(`(${words.map(escape).join('|')})`, 'gi')

  return (
    <>
      {text.split(pattern).map((part, i) =>
        words.some((w) => w.toLowerCase() === part.toLowerCase())
          ? <span key={i} className="highlight">{part}</span>
          : part
      )}
    </>
  )
}

export function SocialLinks({ items = [], className = '' }) {
  return (
    <ul className={`social ${className}`}>
      {items.map((item) => (
        <li key={item.label}>
          <a href={item.href} aria-label={item.label}>{item.short}</a>
        </li>
      ))}
    </ul>
  )
}

export function Photo({ background, label = '', ratio = '4 / 3', radius = '6px' }) {
  const value = background.startsWith('url') ? `${background} center / cover no-repeat` : background

  return (
    <div className="photo" style={{ background: value, aspectRatio: ratio, borderRadius: radius }}>
      {label}
    </div>
  )
}
