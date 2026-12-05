import { Html, Head, Main, NextScript } from 'next/document'

// Runs before first paint: puts the saved theme (cookie) on <body>, so pages never flash the wrong theme.
const themeScript = `
  var light = /(?:^|;\\s*)theme-mode=true/.test(document.cookie);
  document.body.classList.add(light ? 'light' : 'dark');
`

export default function Document () {
  return (
    <Html lang='en'>
      <Head />
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}