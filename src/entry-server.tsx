import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { ServerStyleSheet, ThemeProvider } from 'styled-components'
import { LanguageProvider } from './contexts/LanguageContext'
import { AppRoutes } from './routes/AppRoutes'
import { GlobalStyle } from './styles/global'
import { defaultTheme } from './styles/themes/default'

export { company } from './config/company'
export { legalPages, notFoundPage, staticPages } from './routes/staticPages'

export function render(path: string) {
  const sheet = new ServerStyleSheet()

  try {
    const html = renderToString(
      sheet.collectStyles(
        <ThemeProvider theme={defaultTheme}>
          <StaticRouter location={path}>
            <LanguageProvider>
              <AppRoutes />
            </LanguageProvider>
          </StaticRouter>
          <GlobalStyle />
        </ThemeProvider>,
      ),
    )

    return { html, styles: sheet.getStyleTags() }
  } finally {
    sheet.seal()
  }
}
