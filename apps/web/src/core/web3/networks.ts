import {
  bitcoin,
  bitcoinTestnet,
  mainnet,
  polygonAmoy,
  sepolia,
  solana,
  solanaDevnet,
} from '@reown/appkit/networks'
import type { Chain } from 'viem'

import { config } from '@config'

const isProduction = config.MODE === 'production'

export const evmNetworks: [Chain, ...Chain[]] = isProduction
  ? [mainnet]
  : [sepolia, polygonAmoy]
export const solanaNetworks = isProduction
  ? ([solana] as const)
  : ([solanaDevnet] as const)
export const bitcoinNetworks = isProduction ? [bitcoin] : [bitcoinTestnet]
