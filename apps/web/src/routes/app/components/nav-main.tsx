'use client'

import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

import { type TranslationKey, useTranslate } from '@/localization/utils'
import {
  UiCollapsible,
  UiCollapsibleContent,
  UiCollapsibleTrigger,
} from '@/ui/UiCollapsible/base'
import {
  UiSidebarGroup,
  UiSidebarGroupLabel,
  UiSidebarMenu,
  UiSidebarMenuAction,
  UiSidebarMenuButton,
  UiSidebarMenuItem,
  UiSidebarMenuSub,
  UiSidebarMenuSubButton,
  UiSidebarMenuSubItem,
} from '@/ui/UiSidebar/base'

export interface NavMainItem {
  title: TranslationKey
  url: string
  icon: IconSvgElement
  isActive?: boolean
  items?: {
    title: TranslationKey
    url: string
  }[]
}

export function NavMain({ items }: { items: NavMainItem[] }) {
  const { translate } = useTranslate()

  return (
    <UiSidebarGroup>
      <UiSidebarGroupLabel>{translate('Platform')}</UiSidebarGroupLabel>
      <UiSidebarMenu>
        {items.map(item => (
          <UiCollapsible
            key={item.title}
            defaultOpen={item.isActive}
            render={<UiSidebarMenuItem />}
          >
            <UiSidebarMenuButton
              tooltip={translate(item.title)}
              render={<a href={item.url} />}
            >
              <HugeiconsIcon icon={item.icon} strokeWidth={2} />
              <span>{translate(item.title)}</span>
            </UiSidebarMenuButton>
            {item.items?.length ? (
              <>
                <UiCollapsibleTrigger
                  render={
                    <UiSidebarMenuAction className='data-panel-open:rotate-90'>
                      <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
                      <span className='sr-only'>{translate('Toggle')}</span>
                    </UiSidebarMenuAction>
                  }
                />
                <UiCollapsibleContent>
                  <UiSidebarMenuSub>
                    {item.items?.map(subItem => (
                      <UiSidebarMenuSubItem key={subItem.title}>
                        <UiSidebarMenuSubButton
                          render={<a href={subItem.url} />}
                        >
                          <span>{translate(subItem.title)}</span>
                        </UiSidebarMenuSubButton>
                      </UiSidebarMenuSubItem>
                    ))}
                  </UiSidebarMenuSub>
                </UiCollapsibleContent>
              </>
            ) : null}
          </UiCollapsible>
        ))}
      </UiSidebarMenu>
    </UiSidebarGroup>
  )
}
