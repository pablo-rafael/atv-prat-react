import { Eyebrow, HighlightedText } from './Ui'

export default function MainContent(props) {
  const {
    id,
    eyebrow,
    title,
    highlight,
    subtitle,
    description,
    align = 'center',
    variant = 'light',
    media,
    mediaSide = 'right',
  } = props

  const heading = (
    <>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="main-content__title">
        <HighlightedText text={title} words={[].concat(highlight || [])} />
      </h2>
      {subtitle && <p className="main-content__subtitle">{subtitle}</p>}
      {description && <p className="main-content__description">{description}</p>}
    </>
  )

  const classes = [
    'main-content',
    `main-content--${variant}`,
    `main-content--${align}`,
    media ? `main-content--split main-content--media-${mediaSide}` : '',
  ].join(' ')

  return (
    <section id={id} className={classes}>
      <div className="container">
        {media ? (
          <>
            <div className="main-content__text">
              {heading}
              <div className="main-content__body">{props.children}</div>
            </div>
            <div className="main-content__media">{media}</div>
          </>
        ) : (
          <>
            {heading}
            <div className="main-content__body">{props.children}</div>
          </>
        )}
      </div>
    </section>
  )
}
