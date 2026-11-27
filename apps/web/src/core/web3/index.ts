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

import { reportError } from '@/core/errors/report'

import { evmNetworks, solanaNetworks } from './networks'

// Starts loading immediately but in its own chunk, so it never blocks the
// first render. Wallets report `initializing` until it is ready.
const appKitModule = import('./appkit')
const appKit = appKitModule.then(module => module.appKit)

// Each chain lists its connectors; the first is the default. Add exceptions
// (a hardware wallet, a dev key) after it, e.g. `createPrivateKeyEvmConnector`.
export const evmWallet = createEvmWallet({
  networks: evmNetworks,
  connectors: [
    createAppKitEvmConnector({
      appKit,
      wagmiConfig: appKitModule.then(module => module.wagmiConfig),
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
