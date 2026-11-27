import { createStore } from '../store'
import {
  NetworkNotConfiguredError,
  WalletNotConnectedError,
} from '../wallet/errors'
import type {
  ConnectedAccount,
  ConnectorSnapshot,
  WalletConnector,
} from '../wallet/types'
import { WalletModalClosedError } from './errors'
import type { AppKitClient, AppKitNamespace } from './types'

/**
 * Connector for one namespace of a shared AppKit instance. Connecting opens
 * the AppKit modal and settles through a deferred promise; state is read from
 * AppKit subscriptions outside React, so no update is lost to render batching.
 */
export function createAppKitConnector<TSigner>({
  appKit,
  namespace,
  getSigner,
  id = 'appkit',
}: {
  appKit: AppKitClient
  namespace: AppKitNamespace
  /** Builds the chain signer from AppKit's connected provider. */
  getSigner: () => TSigner | Promise<TSigner>
  id?: string
}): WalletConnector<TSigner> {
  let isReady = false

  const readSnapshot = (): ConnectorSnapshot => {
    const chainId = appKit.getCaipNetwork(namespace)?.id
    if (!isReady) return { status: 'initializing', address: undefined, chainId }

    const account = appKit.getAccount(namespace)
    if (account?.isConnected && account.address) {
      return { status: 'connected', address: account.address, chainId }
    }

    const status = account?.status
    return {
      status:
        status === 'connecting' || status === 'reconnecting'
          ? status
          : 'disconnected',
      address: undefined,
      chainId,
    }
  }

  const store = createStore(readSnapshot())
  const sync = () => store.set(readSnapshot())

  appKit.subscribeAccount(sync, namespace)
  appKit.subscribeCaipNetworkChange(sync)
  void appKit.ready().finally(() => {
    isReady = true
    sync()
  })

  const requireConnected = () => {
    if (store.getSnapshot().status !== 'connected') {
      throw new WalletNotConnectedError(namespace)
    }
  }

  const waitForConnection = (signal?: AbortSignal) => {
    signal?.throwIfAborted()

    const { promise, resolve, reject } =
      Promise.withResolvers<ConnectedAccount>()
    let wasOpened = false

    const resolveIfConnected = () => {
      const snapshot = store.getSnapshot()
      if (snapshot.status === 'connected') resolve(snapshot)
      return snapshot
    }

    const onAbort = () => {
      reject(signal?.reason)
      void appKit.close()
    }

    const unsubscribeStore = store.subscribe(resolveIfConnected)
    const unsubscribeModal = appKit.subscribeState(state => {
      if (state.open) {
        wasOpened = true
        return
      }
      if (!wasOpened) return

      // The modal closes itself right after a successful connection; a
      // connection still in progress settles through the store subscription.
      const { status } = resolveIfConnected()
      if (status === 'disconnected' || status === 'initializing') {
        reject(new WalletModalClosedError(namespace))
      }
    })
    signal?.addEventListener('abort', onAbort, { once: true })

    appKit.open({ view: 'Connect', namespace }).catch(reject)

    return promise.finally(() => {
      unsubscribeStore()
      unsubscribeModal()
      signal?.removeEventListener('abort', onAbort)
    })
  }

  let pendingConnection: Promise<ConnectedAccount> | undefined

  return {
    id,
    getSnapshot: store.getSnapshot,
    subscribe: store.subscribe,
    connect: (options = {}) => {
      const snapshot = store.getSnapshot()
      if (snapshot.status === 'connected') return Promise.resolve(snapshot)

      // Concurrent calls share one modal and one pending connection.
      pendingConnection ??= waitForConnection(options.signal).finally(() => {
        pendingConnection = undefined
      })
      return pendingConnection
    },
    disconnect: () => appKit.disconnect(namespace),
    switchNetwork: async chainId => {
      const network = appKit
        .getCaipNetworks(namespace)
        .find(candidate => candidate.id === chainId)
      if (!network) throw new NetworkNotConfiguredError(chainId)
      await appKit.switchNetwork(network, { throwOnFailure: true })
    },
    getSigner: async () => {
      requireConnected()
      return getSigner()
    },
  }
}
