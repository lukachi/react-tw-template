'use client'

import { ChevronRight, type LucideIcon } from 'lucide-react'

import {
  UiCollapsible,
  UiCollapsibleContent,
  UiCollapsibleTrigger,
} from '@/ui/UiCollapsible'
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
} from '@/ui/UiSidebar'

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon: LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  return (
    <UiSidebarGroup>
      <UiSidebarGroupLabel>Platform</UiSidebarGroupLabel>
      <UiSidebarMenu>
        {items.map(item => (
          <UiCollapsible
            key={item.title}
            defaultOpen={item.isActive}
            render={<UiSidebarMenuItem />}
          >
            <UiSidebarMenuButton
              tooltip={item.title}
              render={<a href={item.url} />}
            >
              <item.icon />
              <span>{item.title}</span>
            </UiSidebarMenuButton>
            {item.items?.length ? (
              <>
                <UiCollapsibleTrigger
                  render={
                    <UiSidebarMenuAction className='data-panel-open:rotate-90'>
                      <ChevronRight />
                      <span className='sr-only'>Toggle</span>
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
                          <span>{subItem.title}</span>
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
