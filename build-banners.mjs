import { readFileSync, writeFileSync } from 'node:fs'

// GitHub README links cannot position a separate button over a picture.
// Wrap each unmodified PNG and its theme control in one responsive SVG.
const file = name => new URL(name, import.meta.url)
for (const [theme, icon] of [['day', 'moon'], ['night', 'sun']]) {
  const banner = readFileSync(file('banner-' + theme + '.png')).toString('base64')
  const symbol = readFileSync(file(icon + '.svg'), 'utf8').match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1]
  writeFileSync(file(theme + '-view.svg'), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 900 300">
  <style>
    .switch { transform: translate(-44px, 8px); }
    @media (max-width: 660px) {
      .switch { transform: translate(-50px, 6px) scale(1.2); }
    }
    @media (max-width: 470px) { .switch { transform: translate(-64px, 6px) scale(1.6); } }
    @media (max-width: 360px) { .switch { transform: translate(-78px, 6px) scale(2); } }
  </style>
  <image width="100%" height="100%" xlink:href="data:image/png;base64,${banner}"/>
  <svg x="100%" overflow="visible">
    <g class="switch">${symbol}    </g>
  </svg>
</svg>
`)
}
