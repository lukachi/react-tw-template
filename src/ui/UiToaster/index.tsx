'use client'

import { AlertCircleIcon, CheckCircle2Icon, InfoIcon } from 'lucide-react'
import { type ReactNode, useCallback, useEffect } from 'react'
import { type ExternalToast, toast, Toaster as Sonner } from 'sonner'

import { useTheme } from '@/contexts/ThemeProvider'
import { emitter } from '@/helpers/event-bus'
import { cn } from '@/theme/utils.ts'

import { DefaultToast } from './components/DefaultToast'

type ToasterProps = React.ComponentProps<typeof Sonner>

export type DefaultToastRenderPayload = {
  title?: ReactNode
  message?: ReactNode
  icon?: ReactNode
}

type ToastPayloadWithDefaultLayout = DefaultToastRenderPayload & {
  children?: never
  duration?: number
}

type ToastPayloadWithCustomChildren = {
  children: ReactNode
  title?: never
  message?: never
  icon?: never
  duration?: never
}

export type DefaultToastPayload = {
  opts?: ExternalToast
} & (ToastPayloadWithDefaultLayout | ToastPayloadWithCustomChildren)

const DEFAULT_DURATION = 5_000

const abortController = new AbortController()

export const UiToaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme()

  const showSuccessToast = useCallback(
    (payload: Partial<DefaultToastPayload>) => {
      toast(
        <DefaultToast
          payload={{
            ...payload,
            icon: payload.icon || <CheckCircle2Icon size={24} />,
          }}
          className='bg-success'
        />,
        {
          duration: DEFAULT_DURATION,
        },
      )
    },
    [],
  )
  const showWarningToast = useCallback(
    (payload: Partial<DefaultToastPayload>) => {
      toast(
        <DefaultToast
          payload={{
            ...payload,
            icon: payload.icon || <AlertCircleIcon size={24} />,
          }}
          className='bg-orange-500'
        />,
        {
          duration: DEFAULT_DURATION,
        },
      )
    },
    [],
  )
  const showErrorToast = useCallback(
    (payload: Partial<DefaultToastPayload>) => {
      toast(
        <DefaultToast
          payload={{
            ...payload,
            icon: payload.icon || <AlertCircleIcon size={24} />,
          }}
          className='bg-red-500'
        />,
        {
          duration: DEFAULT_DURATION,
        },
      )
    },
    [],
  )
  const showInfoToast = useCallback((payload: Partial<DefaultToastPayload>) => {
    toast(
      <DefaultToast
        payload={{
          ...payload,
          icon: payload.icon || <InfoIcon size={24} />,
        }}
        className='bg-blue-500'
      />,
      {
        duration: DEFAULT_DURATION,
      },
    )
  }, [])

  useEffect(() => {
    emitter.on('success', e => showSuccessToast(e.data))
    emitter.on('warning', e => showWarningToast(e.data))
    emitter.on('error', e => showErrorToast(e.data))
    emitter.on('info', e => showInfoToast(e.data))

    return () => {
      emitter.off('success', e => showSuccessToast(e.data))
      emitter.off('warning', e => showWarningToast(e.data))
      emitter.off('error', e => showErrorToast(e.data))
      emitter.off('info', e => showInfoToast(e.data))
      abortController.abort()
    }
  }, [showErrorToast, showInfoToast, showSuccessToast, showWarningToast])

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className='toaster group'
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: cn('p-0'),
          // 'group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg',
          description: cn(),
          // 'group-[.toast]:text-muted-foreground'
          actionButton: cn(),
          // 'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground',
          cancelButton: cn(),
          // 'group-[.toast]:bg-muted group-[.toast]:text-muted-foreground',
        },
      }}
      {...props}
    />
  )
}
