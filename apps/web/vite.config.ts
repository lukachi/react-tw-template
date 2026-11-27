import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig(({ mode }) => ({
  server: {
    sourcemapIgnoreList: false,
  },
  plugins: [
    // React Compiler runs natively in Oxc; no manual memoization needed.
    react({ compiler: true }),
    tailwindcss(),
    // Web3 SDKs expect Node globals in the browser.
    nodePolyfills({
      globals: {
        Buffer: true,
        global: true,
        process: true,
      },
    }),
  ],
  // Vite DevTools: inspector in dev (toggle with Shift+Alt+D). `analyze` mode
  // runs the Rolldown build analysis (chunks, packages, duplicates) and keeps
  // its UI server running, so it never applies to a regular build.
  devtools: {
    apply: mode === 'analyze' ? 'build' : 'serve',
    embeddedVisibility: 'passive',
  },
  resolve: {
    tsconfigPaths: true,
    dedupe: ['react', 'react-dom'],
  },
  build: {
    target: 'esnext',
    sourcemap: true,
  },
}))
