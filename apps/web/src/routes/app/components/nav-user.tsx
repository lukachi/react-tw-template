'use client'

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
import Avatar from 'boring-avatars'

import { useEthContext } from '@/contexts/Web3Provider/EthProvider'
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

export function NavUser() {
  const { address, connect, disconnect } = useEthContext()

  const { isMobile } = useUiSidebar()
  const { translate } = useTranslate()

  const UserAvatar = () => {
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

  const UserInitials = () => {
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
                <UserAvatar />
                <UserInitials />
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
            <UiDropdownMenuLabel className='p-0 font-normal'>
              <div className='flex items-center gap-2 px-1 py-1.5 text-left text-sm'>
                <UserAvatar />
                <UserInitials />
              </div>
            </UiDropdownMenuLabel>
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
                <UiDropdownMenuItem onClick={disconnect}>
                  <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} />
                  {translate('Log out')}
                </UiDropdownMenuItem>
              </>
            ) : (
              <UiDropdownMenuItem onClick={connect}>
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
