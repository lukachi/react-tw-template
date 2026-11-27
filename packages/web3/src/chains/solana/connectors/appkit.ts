import type { Provider } from '@reown/appkit-adapter-solana'

import { createAppKitConnector } from '../../../appkit/create-appkit-connector'
import type { AppKitClient } from '../../../appkit/types'
import { WalletNotConnectedError } from '../../../wallet/errors'
import type { WalletConnector } from '../../../wallet/types'
import type { SolanaSigner } from '../types'

/** Default Solana connector: the AppKit modal with its Solana adapter. */
export function createAppKitSolanaConnector({
  appKit,
}: {
  appKit: AppKitClient
}): WalletConnector<SolanaSigner> {
  return createAppKitConnector<SolanaSigner>({
    appKit,
    namespace: 'solana',
    getSigner: () => {
      const provider = appKit.getProvider<Provider>('solana')
      if (!provider) throw new WalletNotConnectedError('solana')
      return provider
    },
  })
}
