import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { ErrorBoundary } from 'react-error-boundary'

import { ErrorFallback } from '@/common/ErrorFallback'
import { reportError } from '@/core/errors/report'
import { queryClient } from '@/query-client'
import { router } from '@/routes/router'
import { config } from '@config'

import { ThemeProvider } from './contexts/ThemeProvider'
import { Web3Provider } from './contexts/Web3Provider'

const metadata = {
  title: 'react-tw-template',
  description: 'lorem ipsum dolor sit amet consectetur adipiscing elit',
  url: 'https://example.com',
  image: 'https://example.org/branding/og-img.png',
  locale: 'en_GB',
  type: 'website',
  twitter: {
    card: 'summary_large_image',
    domain: 'example.org',
    url: 'https://example.org',
    title: 'react-tw-template',
    description: 'react-tw-template',
    image: 'https://example.org/branding/og-img.png',
  },
}

export function App() {
  return (
    // Outermost backstop for failures outside the router (providers, shell).
    // Route render failures are caught and reported by the router itself.
    <ErrorBoundary
      onError={(error, info) =>
        reportError(error, {
          captureOrigin: false,
          module: 'app-root',
          context: { componentStack: info.componentStack },
        })
      }
      fallbackRender={({ error }) => (
        <ErrorFallback error={error} onReset={() => window.location.reload()} />
      )}
    >
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <title>{config.VITE_APP_NAME}</title>
          <meta name='description' content={metadata.description} />
          <meta property='og:title' content={metadata.title} />
          <meta property='og:description' content={metadata.description} />
          <meta property='og:url' content={metadata.url} />
          <meta property='og:image' content={metadata.image} />
          <meta property='og:locale' content={metadata.locale} />
          <meta property='og:type' content={metadata.type} />

          {/* <!-- Twitter Meta Tags --> */}
          <meta name='twitter:card' content={metadata.twitter.card} />
          <meta property='twitter:domain' content={metadata.twitter.domain} />
          <meta property='twitter:url' content={metadata.twitter.url} />
          <meta name='twitter:title' content={metadata.twitter.title} />
          <meta
            name='twitter:description'
            content={metadata.twitter.description}
          />
          <meta name='twitter:image' content={metadata.twitter.image} />

          <Web3Provider>
            <RouterProvider router={router} />
          </Web3Provider>
        </QueryClientProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
