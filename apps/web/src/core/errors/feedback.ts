import type { ReactNode } from 'react'

import { emitter } from '@/core/event-bus'
import { translate } from '@/localization/utils'

function toToastPayload(message: ReactNode, duration?: number) {
  return {
    ...(typeof message === 'string' ? { message } : { children: message }),
    opts: { duration },
  }
}

/**
 * User feedback for a failed interaction. Presentation only: the boundary that
 * owns the failure reports it separately with `reportError` when needed.
 * Pass product copy; technical error messages never reach users.
 */
export function showError(message?: ReactNode, duration?: number): void {
  void emitter.emit(
    'error',
    toToastPayload(message ?? translate('Something went wrong'), duration),
  )
}

export function showWarning(message: ReactNode, duration?: number): void {
  void emitter.emit('warning', toToastPayload(message, duration))
}
