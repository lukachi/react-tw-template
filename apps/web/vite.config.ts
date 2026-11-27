import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig } from 'vite'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig(({ mode }) => ({
  server: {
    sourcemapIgnoreList: false,
  },
  plugins: [
    react(),
    tailwindcss(),
    // Web3 SDKs expect Node globals in the browser.
    nodePolyfills({
      globals: {
        Buffer: true,
        global: true,
        process: true,
      },
    }),
    ...(mode === 'analyze' ? [visualizer({ open: true })] : []),
  ],
  resolve: {
    tsconfigPaths: true,
    dedupe: ['react', 'react-dom'],
  },
  build: {
    target: 'esnext',
    sourcemap: true,
  },
}))
