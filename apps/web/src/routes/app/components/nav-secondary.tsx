import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import * as React from 'react'

import { type TranslationKey, useTranslate } from '@/localization/utils'
import {
  UiSidebarGroup,
  UiSidebarGroupContent,
  UiSidebarMenu,
  UiSidebarMenuButton,
  UiSidebarMenuItem,
} from '@/ui/UiSidebar/base'

export interface NavSecondaryItem {
  title: TranslationKey
  url: string
  icon: IconSvgElement
}

export function NavSecondary({
  items,
  ...props
}: {
  items: NavSecondaryItem[]
} & React.ComponentPropsWithoutRef<typeof UiSidebarGroup>) {
  const { translate } = useTranslate()

  return (
    <UiSidebarGroup {...props}>
      <UiSidebarGroupContent>
        <UiSidebarMenu>
          {items.map(item => (
            <UiSidebarMenuItem key={item.title}>
              <UiSidebarMenuButton size='sm' render={<a href={item.url} />}>
                <HugeiconsIcon icon={item.icon} strokeWidth={2} />
                <span>{translate(item.title)}</span>
              </UiSidebarMenuButton>
            </UiSidebarMenuItem>
          ))}
        </UiSidebarMenu>
      </UiSidebarGroupContent>
    </UiSidebarGroup>
  )
}
