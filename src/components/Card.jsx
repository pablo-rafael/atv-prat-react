export default function Card(props) {
  const {
    variant = 'plain',
    color = 'pink',
    eyebrow,
    title,
    unit,
    badge,
    image,
    footer,
    className = '',
    onClick,
  } = props

  const background = image && (image.startsWith('url') ? `${image} center / cover no-repeat` : image)

  const clickable = onClick
    ? {
        onClick,
        role: 'button',
        tabIndex: 0,
        onKeyDown: (e) => e.key === 'Enter' && onClick(),
      }
    : {}

  return (
    <article
      className={`card card--${variant} card--${color} ${className}`}
      style={variant === 'track' ? { background } : undefined}
      {...clickable}
    >
      {badge && <span className="card__badge">{badge}</span>}

      {variant === 'article' && image && <div className="card__image" style={{ background }} />}

      <div className="card__body">
        {eyebrow && <p className="card__eyebrow">{eyebrow}</p>}
        {title && (
          <h3 className="card__title">
            {title}
            {unit && <small>{unit}</small>}
          </h3>
        )}
        {props.children}
      </div>

      {footer && <div className="card__footer">{footer}</div>}
    </article>
  )
}
