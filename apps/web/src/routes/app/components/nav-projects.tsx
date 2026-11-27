'use client'

import {
  Delete02Icon,
  Folder01Icon,
  MoreHorizontalIcon,
  Share01Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

import { useTranslate } from '@/localization/utils'
import {
  UiDropdownMenu,
  UiDropdownMenuContent,
  UiDropdownMenuItem,
  UiDropdownMenuSeparator,
  UiDropdownMenuTrigger,
} from '@/ui/UiDropdownMenu/base'
import {
  UiSidebarGroup,
  UiSidebarGroupLabel,
  UiSidebarMenu,
  UiSidebarMenuAction,
  UiSidebarMenuButton,
  UiSidebarMenuItem,
  useUiSidebar,
} from '@/ui/UiSidebar/base'

export function NavProjects({
  projects,
}: {
  projects: {
    name: string
    url: string
    icon: IconSvgElement
  }[]
}) {
  const { isMobile } = useUiSidebar()
  const { translate } = useTranslate()

  return (
    <UiSidebarGroup className='group-data-[collapsible=icon]:hidden'>
      <UiSidebarGroupLabel>{translate('Projects')}</UiSidebarGroupLabel>
      <UiSidebarMenu>
        {projects.map(item => (
          <UiSidebarMenuItem key={item.name}>
            <UiSidebarMenuButton render={<a href={item.url} />}>
              <HugeiconsIcon icon={item.icon} strokeWidth={2} />
              <span>{item.name}</span>
            </UiSidebarMenuButton>
            <UiDropdownMenu>
              <UiDropdownMenuTrigger
                render={
                  <UiSidebarMenuAction showOnHover>
                    <HugeiconsIcon icon={MoreHorizontalIcon} strokeWidth={2} />
                    <span className='sr-only'>{translate('More')}</span>
                  </UiSidebarMenuAction>
                }
              />
              <UiDropdownMenuContent
                className='w-48'
                side={isMobile ? 'bottom' : 'right'}
                align={isMobile ? 'end' : 'start'}
              >
                <UiDropdownMenuItem>
                  <HugeiconsIcon
                    icon={Folder01Icon}
                    strokeWidth={2}
                    className='text-muted-foreground'
                  />
                  <span>{translate('View Project')}</span>
                </UiDropdownMenuItem>
                <UiDropdownMenuItem>
                  <HugeiconsIcon
                    icon={Share01Icon}
                    strokeWidth={2}
                    className='text-muted-foreground'
                  />
                  <span>{translate('Share Project')}</span>
                </UiDropdownMenuItem>
                <UiDropdownMenuSeparator />
                <UiDropdownMenuItem>
                  <HugeiconsIcon
                    icon={Delete02Icon}
                    strokeWidth={2}
                    className='text-muted-foreground'
                  />
                  <span>{translate('Delete Project')}</span>
                </UiDropdownMenuItem>
              </UiDropdownMenuContent>
            </UiDropdownMenu>
          </UiSidebarMenuItem>
        ))}
        <UiSidebarMenuItem>
          <UiSidebarMenuButton>
            <HugeiconsIcon icon={MoreHorizontalIcon} strokeWidth={2} />
            <span>{translate('More')}</span>
          </UiSidebarMenuButton>
        </UiSidebarMenuItem>
      </UiSidebarMenu>
    </UiSidebarGroup>
  )
}
