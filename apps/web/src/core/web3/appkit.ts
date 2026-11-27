// Loaded with a dynamic import: AppKit and its adapters stay out of the
// initial bundle and load right after first paint.
import { createAppKit } from '@reown/appkit'
import { BitcoinAdapter } from '@reown/appkit-adapter-bitcoin'
import { SolanaAdapter } from '@reown/appkit-adapter-solana'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'

import { config } from '@config'

import { bitcoinNetworks, evmNetworks, solanaNetworks } from './networks'

const projectId = config.VITE_REOWN_PROJECT_ID

const wagmiAdapter = new WagmiAdapter({ networks: evmNetworks, projectId })

export const wagmiConfig = wagmiAdapter.wagmiConfig

export const appKit = createAppKit({
  adapters: [
    wagmiAdapter,
    new SolanaAdapter(),
    new BitcoinAdapter({ projectId }),
  ],
  networks: [...evmNetworks, ...solanaNetworks, ...bitcoinNetworks],
  projectId,
  metadata: {
    name: config.VITE_APP_NAME,
    // TODO: share one app description (env) with index.html and the manifest;
    // wallets show `name` and `description` together.
    description: config.VITE_APP_NAME,
    url: window.origin,
    // Wallets render this as a square avatar, and native mobile wallets often
    // cannot draw SVG: use the square PNG, not the wide logo.
    icons: [`${window.origin}/branding/android-chrome-512x512.png`],
  },
  enableCoinbase: false,
  allowUnsupportedChain: true,
  allWallets: 'HIDE',
  features: {
    analytics: false,
    email: false,
    socials: false,
  },
})
