import {
  CheckmarkBadge01Icon,
  CreditCardIcon,
  Login01Icon,
  Logout01Icon,
  Notification01Icon,
  SparklesIcon,
  UnfoldMoreIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { WalletModalClosedError } from '@repo/web3'
import { useSnapshot } from '@repo/web3/react'
import Avatar from 'boring-avatars'

import { showError } from '@/core/errors/feedback'
import { reportError } from '@/core/errors/report'
import { evmWallet } from '@/core/web3'
import { useTranslate } from '@/localization/utils'
import { UiAvatar, UiAvatarFallback } from '@/ui/UiAvatar/base'
import {
  UiDropdownMenu,
  UiDropdownMenuContent,
  UiDropdownMenuGroup,
  UiDropdownMenuItem,
  UiDropdownMenuLabel,
  UiDropdownMenuSeparator,
  UiDropdownMenuTrigger,
} from '@/ui/UiDropdownMenu/base'
import {
  UiSidebarMenu,
  UiSidebarMenuButton,
  UiSidebarMenuItem,
  useUiSidebar,
} from '@/ui/UiSidebar/base'

function UserAvatar({ address }: { address: string | undefined }) {
  if (!address) {
    return (
      <UiAvatar className='h-8 w-8 rounded-lg'>
        <UiAvatarFallback className='rounded-lg'>CN</UiAvatarFallback>
      </UiAvatar>
    )
  }

  return (
    <Avatar
      name={address}
      size={32}
      colors={[
        'var(--chart-1)',
        'var(--chart-2)',
        'var(--chart-3)',
        'var(--chart-4)',
        'var(--chart-5)',
      ]}
    />
  )
}

function UserInitials({ address }: { address: string | undefined }) {
  const { translate } = useTranslate()

  if (!address) {
    return (
      <div className='grid flex-1 text-left text-sm leading-tight'>
        <span className='truncate font-medium'>
          {translate('Connect your wallet')}
        </span>
      </div>
    )
  }

  return (
    <div className='grid flex-1 text-left text-sm leading-tight'>
      <span className='truncate font-medium'>{translate('address')}</span>
      <span className='truncate text-xs'>{address}</span>
    </div>
  )
}

export function NavUser() {
  const wallet = useSnapshot(evmWallet)
  const address = wallet.status === 'connected' ? wallet.address : undefined

  const { isMobile } = useUiSidebar()
  const { translate } = useTranslate()

  const handleConnect = async () => {
    try {
      await evmWallet.connect()
    } catch (error) {
      if (error instanceof WalletModalClosedError) return
      reportError(error, { module: 'wallet' })
      showError(translate('Unable to connect the wallet.'))
    }
  }

  const handleDisconnect = async () => {
    try {
      await evmWallet.disconnect()
    } catch (error) {
      reportError(error, { module: 'wallet' })
      showError(translate('Unable to disconnect the wallet.'))
    }
  }

  return (
    <UiSidebarMenu>
      <UiSidebarMenuItem>
        <UiDropdownMenu>
          <UiDropdownMenuTrigger
            render={
              <UiSidebarMenuButton
                size='lg'
                className='data-[popup-open]:bg-sidebar-accent data-[popup-open]:text-sidebar-accent-foreground'
              >
                <UserAvatar address={address} />
                <UserInitials address={address} />
                <HugeiconsIcon
                  icon={UnfoldMoreIcon}
                  strokeWidth={2}
                  className='ml-auto size-4'
                />
              </UiSidebarMenuButton>
            }
          />
          <UiDropdownMenuContent
            className='w-(--anchor-width) min-w-56 rounded-lg'
            side={isMobile ? 'bottom' : 'right'}
            align='end'
            sideOffset={4}
          >
            <UiDropdownMenuGroup>
              <UiDropdownMenuLabel className='p-0 font-normal'>
                <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
                  <UserAvatar address={address} />
                  <UserInitials address={address} />
                </div>
              </UiDropdownMenuLabel>
            </UiDropdownMenuGroup>
            <UiDropdownMenuSeparator />

            {address ? (
              <>
                <UiDropdownMenuGroup>
                  <UiDropdownMenuItem>
                    <HugeiconsIcon icon={SparklesIcon} strokeWidth={2} />
                    {translate('Upgrade to Pro')}
                  </UiDropdownMenuItem>
                </UiDropdownMenuGroup>
                <UiDropdownMenuSeparator />
                <UiDropdownMenuGroup>
                  <UiDropdownMenuItem>
                    <HugeiconsIcon
                      icon={CheckmarkBadge01Icon}
                      strokeWidth={2}
                    />
                    {translate('Account')}
                  </UiDropdownMenuItem>
                  <UiDropdownMenuItem>
                    <HugeiconsIcon icon={CreditCardIcon} strokeWidth={2} />
                    {translate('Billing')}
                  </UiDropdownMenuItem>
                  <UiDropdownMenuItem>
                    <HugeiconsIcon icon={Notification01Icon} strokeWidth={2} />
                    {translate('Notifications')}
                  </UiDropdownMenuItem>
                </UiDropdownMenuGroup>
                <UiDropdownMenuSeparator />
                <UiDropdownMenuItem onClick={() => void handleDisconnect()}>
                  <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} />
                  {translate('Log out')}
                </UiDropdownMenuItem>
              </>
            ) : (
              <UiDropdownMenuItem onClick={() => void handleConnect()}>
                <HugeiconsIcon icon={Login01Icon} strokeWidth={2} />
                {translate('Connect')}
              </UiDropdownMenuItem>
            )}
          </UiDropdownMenuContent>
        </UiDropdownMenu>
      </UiSidebarMenuItem>
    </UiSidebarMenu>
  )
}
