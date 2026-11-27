import { createAppKit } from '@reown/appkit'
import { BitcoinAdapter } from '@reown/appkit-adapter-bitcoin'
import { SolanaAdapter } from '@reown/appkit-adapter-solana'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import {
  bitcoin,
  bitcoinTestnet,
  mainnet,
  polygonAmoy,
  sepolia,
  solana,
  solanaDevnet,
} from '@reown/appkit/networks'
import { createTransactionFlow } from '@repo/web3'
import {
  createAppKitBitcoinConnector,
  createBitcoinWallet,
} from '@repo/web3/bitcoin'
import {
  createAppKitEvmConnector,
  createEvmWallet,
  isEvmUserRejection,
} from '@repo/web3/evm'
import {
  createAppKitSolanaConnector,
  createSolanaWallet,
} from '@repo/web3/solana'
import type { Chain } from 'viem'

import { reportError } from '@/core/errors/report'
import { config } from '@config'

const projectId = '41f8085dc01ff1ca42c6efcb2c12c169'

const isProduction = config.MODE === 'production'

const evmNetworks: [Chain, ...Chain[]] = isProduction
  ? [mainnet]
  : [sepolia, polygonAmoy]
const solanaNetworks = isProduction
  ? ([solana] as const)
  : ([solanaDevnet] as const)
const bitcoinNetworks = isProduction ? [bitcoin] : [bitcoinTestnet]

const wagmiAdapter = new WagmiAdapter({ networks: evmNetworks, projectId })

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

// Each chain lists its connectors; the first is the default. Add exceptions
// (a hardware wallet, a dev key) after it, e.g. `createPrivateKeyEvmConnector`.
export const evmWallet = createEvmWallet({
  networks: evmNetworks,
  connectors: [
    createAppKitEvmConnector({
      appKit,
      wagmiConfig: wagmiAdapter.wagmiConfig,
    }),
  ],
})
export const solanaWallet = createSolanaWallet({
  networks: solanaNetworks,
  connectors: [createAppKitSolanaConnector({ appKit })],
})
export const bitcoinWallet = createBitcoinWallet({
  connectors: [createAppKitBitcoinConnector({ appKit })],
})

export const transactionFlow = createTransactionFlow({
  onStepError: (error, step) => {
    // A rejection in the wallet is the user's decision, not an incident.
    if (isEvmUserRejection(error)) return
    reportError(error, {
      captureOrigin: false,
      module: 'transaction-flow',
      context: { step: step.title },
    })
  },
})
