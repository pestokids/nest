import type { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import app from '../styles/app.css?url'
import inter from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url'
import bricolage from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2?url'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { name: 'robots', content: 'noindex' },
      { name: 'theme-color', content: '#FBFAF4' },
      { title: 'Nest · Pesto' },
      { name: 'description', content: 'Pesto\u2019s back office. Pesto team only.' },
      { name: 'apple-mobile-web-app-title', content: 'Nest' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
      // Link previews (WhatsApp, Slack, iMessage). Crawlers need an absolute image URL.
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Nest' },
      { property: 'og:title', content: 'Nest · Pesto' },
      { property: 'og:description', content: 'Pesto\u2019s back office. Pesto team only.' },
      { property: 'og:url', content: 'https://nest.pestokids.com' },
      { property: 'og:image', content: 'https://nest.pestokids.com/og.png' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'nest. Pesto\u2019s back office.' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: 'https://nest.pestokids.com/og.png' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/manifest.webmanifest' },
      // The two fonts every screen uses, from our own domain. The rest load when needed.
      ...[inter, bricolage].map((href) => ({ rel: 'preload', href, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' as const })),
      // One stylesheet, so one request before the first paint. Add new files to app.css.
      { rel: 'stylesheet', href: app },
    ],
  }),
  component: () => (
    <RootDocument>
      <Outlet />
    </RootDocument>
  ),
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
