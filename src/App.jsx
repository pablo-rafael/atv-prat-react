import { useState } from 'react'
import './App.css'

import { Header, Hero, MainContent, Card, Button, SocialLinks, Photo, Footer } from './components'

import {
  navLinks, socialLinks, heroEvent, tracks, artists, tickets,
  moments, articles, contacts, galleryTiles, footerLinks, loremText,
} from './data/content'

export default function App() {
  const [activeTrack, setActiveTrack] = useState(1)
  const [playing, setPlaying] = useState(false)
  const [artistIndex, setArtistIndex] = useState(0)

  const artist = artists[artistIndex]
  const changeArtist = (step) => setArtistIndex((i) => (i + step + artists.length) % artists.length)
  const changeTrack = (step) => setActiveTrack((i) => (i + step + tracks.length) % tracks.length)

  return (
    <>
      <Header links={navLinks} ctaLabel="Comprar ingresso" />

      <Hero
        title="Festival Deep House"
        ghostText="Música"
        email="email@festivaldeep.com"
        social={socialLinks}
        event={heroEvent}
      />

      <MainContent
        id="about"
        variant="soft"
        align="left"
        title="Lorem ipsum dolor sit amet. Sed internos recusandae ut libero debitis id blanditiis."
        highlight={['Lorem ipsum', 'recusandae']}
        description="Lorem ipsum dolor sit amet. Sed internos recusandae ut libero debitis id blanditiis dolores sed galisum similique sit rerum unde?"
        media={<Photo background="linear-gradient(135deg, #e8336d, #7a2bd6)" label="Foto" ratio="1 / 1" />}
      >
        <Button size="sm">Mais informações</Button>
      </MainContent>

      <MainContent
        id="music"
        title="O Deep House tem a playlist com seu estilo"
        highlight="Lançamentos"
        description={loremText}
      >
        <div className="tracks">
          {tracks.map((track, i) => (
            <Card
              key={track.id}
              variant="track"
              image={track.image}
              eyebrow={track.date}
              title={track.title}
              className={i === activeTrack ? 'is-active' : ''}
              onClick={() => setActiveTrack(i)}
            >
              {i === activeTrack && (
                <div className="player">
                  <div className="player__bar"><span /></div>
                  <div className="player__controls">
                    <button type="button" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); changeTrack(-1) }}>«</button>
                    <button type="button" aria-label={playing ? 'Pausar' : 'Tocar'} onClick={(e) => { e.stopPropagation(); setPlaying((p) => !p) }}>
                      {playing ? '❚❚' : '▶'}
                    </button>
                    <button type="button" aria-label="Próxima" onClick={(e) => { e.stopPropagation(); changeTrack(1) }}>»</button>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
        <Button size="sm">Download</Button>
      </MainContent>

      <MainContent
        variant="light"
        align="left"
        mediaSide="right"
        eyebrow="As atrações"
        title={artist.name}
        highlight={artist.highlight}
        subtitle={artist.role}
        description={artist.text}
        media={
          <div className="artist-media">
            <Photo background={artist.image} label={`Foto: ${artist.name}`} ratio="1 / 0.87" />
            <div className="artist-arrows">
              <button type="button" className="is-pink" onClick={() => changeArtist(1)} aria-label="Próximo artista">→</button>
              <button type="button" onClick={() => changeArtist(-1)} aria-label="Artista anterior">←</button>
            </div>
          </div>
        }
      >
        <SocialLinks items={socialLinks} className="social--pink" />
      </MainContent>

      <MainContent
        id="tickets"
        variant="tint"
        eyebrow="Confira os preços dos ingressos"
        title="Escolha o melhor!"
        highlight="melhor"
        description={loremText}
      >
        <div className="cards-grid cards-grid--plans">
          {tickets.map((ticket) => (
            <Card
              key={ticket.id}
              variant="plan"
              color={ticket.color}
              badge={ticket.currency}
              eyebrow={ticket.eyebrow}
              title={ticket.price}
              unit={ticket.currency}
              footer={<Button size="sm">Comprar</Button>}
            >
              {ticket.text}
            </Card>
          ))}
        </div>
      </MainContent>

      <MainContent
        variant="light"
        align="left"
        mediaSide="right"
        title="Melhores momentos da nossa última edição"
        highlight={['Melhores momentos']}
        description="Lorem ipsum dolor sit amet. Sed internos recusandae ut libero debitis id blanditiis dolores sed galisum similique sit rerum unde?"
        media={
          <div className="mosaic">
            {moments.map((background, i) => (
              <Photo key={i} background={background} ratio="1 / 1" radius="0" />
            ))}
          </div>
        }
      />

      <MainContent
        variant="banner"
        title="Nos siga nas redes sociais"
        description="Fique por dentro do que vai rolar no Deep House."
      >
        <Button size="sm">Seguir agora</Button>
      </MainContent>

      <MainContent
        id="blog"
        eyebrow="Últimas atualizações"
        title="Artigos recentes"
        highlight="Artigos"
      >
        <div className="cards-grid">
          {articles.map((article) => (
            <Card
              key={article.id}
              variant="article"
              image={article.image}
              title={article.title}
              footer={
                <div className="author">
                  <span className="author__avatar" />
                  <div>
                    <small>Autor:</small>
                    <strong>{article.author}</strong>
                  </div>
                </div>
              }
            >
              {article.text}
            </Card>
          ))}
        </div>
      </MainContent>

      <Footer
        contacts={contacts}
        gallery={galleryTiles}
        links={footerLinks}
        copyright={`Copyright @Deep House - ${new Date().getFullYear()}`}
      />
    </>
  )
}
