# Site de música – React (props, children e exportação múltipla)

Projeto-base em React inspirado no layout "Music Website" (DJI). As fotos do layout
não vêm no arquivo, então elas são representadas por gradientes (veja "Trocando as imagens").

## Como rodar
1. Abra a pasta do projeto no VSCode (a que tem o `package.json`).
2. No terminal: `npm install`
3. Depois: `npm run dev` e abra o endereço mostrado (normalmente http://localhost:5173).

## Onde está cada conceito
| Conceito | Arquivo |
|---|---|
| `export default` e importação | `components/MainContent.jsx`, `components/Card.jsx`, `App.jsx` |
| **Exportação múltipla** (vários `export` no mesmo arquivo) | `components/Ui.jsx` (`Button`, `Eyebrow`, `HighlightedText`, `SocialLinks`, `Photo`) e `data/content.js` |
| default + nomeado no mesmo arquivo | `components/Hero.jsx` (`Hero` e `Countdown`) e `components/Footer.jsx` (`Footer` e `ContactItem`) |
| Importar tudo numa linha | `components/index.js` (arquivo "barrel") |
| **Props** | `MainContent` (title, highlight, align, variant, media…), `Card` (variant, color, title, image…), `Hero`, `Footer` |
| **props.children** | `MainContent` e `Card` (conteúdo escrito entre as tags), `ContactItem` |
| Estilização com classes | `App.css` |

## Experimente
- Em `App.jsx`, mude `variant="soft"` para `"tint"` ou `align="left"` para `"center"` em algum `MainContent`.
- Troque `color="orange"` por `"purple"` em um `Card` de ingresso.
- Coloque outros elementos (lista, botão, imagem) como `children` de um `Card`.

## Trocando as imagens
Coloque as fotos em `public/img/` e, em `src/data/content.js` (ou direto no `App.jsx`),
troque o gradiente por `url(/img/nome-da-foto.jpg)`. No `Hero`, use a prop `image`.
