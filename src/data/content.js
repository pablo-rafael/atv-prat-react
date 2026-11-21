const grad = (a, b, angle = 135) => `linear-gradient(${angle}deg, ${a}, ${b})`
const lorem = 'Lorem ipsum dolor sit amet. Sed internos recusandae ut libero debitis id blanditiis.'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Sobre nós', href: '#about' },
  { label: 'Evento', href: '#tickets' },
  { label: 'Playlists', href: '#music' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contato', href: '#contact' },
]

export const socialLinks = [
  { label: 'YouTube', short: 'yt', href: '#' },
  { label: 'Instagram', short: 'ig', href: '#' },
  { label: 'Facebook', short: 'f', href: '#' },
  { label: 'LinkedIn', short: 'in', href: '#' },
]

export const heroEvent = {
  day: '10',
  month: 'Jan 2027',
  time: '18:00 - 03:00',
  name: 'Festival Deep House',
  place: 'Local, Cidade, País',
  target: '2027-01-10T08:00:00', // data da contagem regressiva
}

export const tracks = [
  { id: 1, title: 'Dance Mix', date: '03 out 2026', image: grad('#7b1fa2', '#e8336d') },
  { id: 2, title: 'Puro Rock', date: '04 out 2026', image: grad('#2a1466', '#7a2bd6', 160) },
  { id: 3, title: 'Live Session', date: '05 out 2026', image: grad('#17366b', '#c2528d', 120) },
]

export const artists = [
  { id: 1, name: 'Artista 1', highlight: 'Arbit', role: 'Estilo', text: lorem, image: grad('#8a5a44', '#d7a98c') },
  { id: 2, name: 'Artista 2', highlight: 'Arbit', role: 'Estilo', text: lorem, image: grad('#244a8f', '#8fb4ff') },
  { id: 3, name: 'Artista 3', highlight: 'Arbit', role: 'Estilo', text: lorem, image: grad('#8f2f6b', '#ff9bc6') },
]

export const tickets = [
  { id: 1, color: 'pink', eyebrow: 'PISTA SIMPLES', price: '50', currency: 'R$', text: lorem },
  { id: 2, color: 'orange', eyebrow: 'PISTA PREMIUM', price: '70', currency: 'R$', text: lorem },
  { id: 3, color: 'purple', eyebrow: 'BACK STAGE', price: '100', currency: 'R$', text: lorem },
]

export const moments = [
  grad('#b6334a', '#f27b6b'),
  grad('#2c3550', '#9aa7c7'),
  grad('#6b5a4a', '#d1b79a'),
  grad('#1c2352', '#5a63d6'),
  grad('#3a1d57', '#a85fd0'),
  grad('#1b1b1b', '#8a6a3a'),
]

export const articles = [
  { id: 1, title: 'Lorem ipsum dolor sit amet', author: 'John Doe', text: lorem, image: grad('#0b1f5c', '#2f7bff') },
  { id: 2, title: 'Lorem ipsum dolor sit amet', author: 'John Doe', text: lorem, image: grad('#c0392b', '#f5a623') },
  { id: 3, title: 'Lorem ipsum dolor sit amet', author: 'John Doe', text: lorem, image: grad('#12266b', '#6a5acd') },
]

export const contacts = [
  { id: 1, icon: 'phone', label: 'Telefone', value: '+55 00 0000.0000' },
  { id: 2, icon: 'email', label: 'Email', value: 'email@festivaldeep.com' },
  { id: 3, icon: 'address', label: 'Endereço', value: 'Endereço completo n° 000, Bairro, Cidade UF' },
]

export const galleryTiles = [
  grad('#3a1d57', '#e8336d'),
  grad('#1c2352', '#7a2bd6'),
  grad('#111', '#555'),
  grad('#2a2a40', '#7c6a9a'),
  grad('#a8744c', '#e8c9a0'),
  grad('#3b2a1a', '#a07a4a'),
]

export const footerLinks = ['Facebook', 'Instagram', 'Twitter', 'Spotify']

export const loremText = lorem
