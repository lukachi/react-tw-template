// Loaded with a dynamic import: AppKit and its adapters stay out of the
// initial bundle and load right after first paint.
import { createAppKit } from '@reown/appkit'
import { BitcoinAdapter } from '@reown/appkit-adapter-bitcoin'
import { SolanaAdapter } from '@reown/appkit-adapter-solana'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'

import { config } from '@config'

import { bitcoinNetworks, evmNetworks, solanaNetworks } from './networks'

const projectId = '41f8085dc01ff1ca42c6efcb2c12c169'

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
    description: config.VITE_APP_NAME,
    url: window.origin,
    icons: [`${window.origin}/branding/logo.svg`],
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
