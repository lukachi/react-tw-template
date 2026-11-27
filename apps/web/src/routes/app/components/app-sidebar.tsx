'use client'

import {
  BookOpen01Icon,
  CommandIcon,
  ComputerTerminal01Icon,
  FrameIcon,
  LifebuoyIcon,
  MapsIcon,
  PieChartIcon,
  RoboticIcon,
  SentIcon,
  Settings02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import * as React from 'react'

import { useTranslate } from '@/localization/utils'
import {
  UiSidebar,
  UiSidebarContent,
  UiSidebarFooter,
  UiSidebarHeader,
  UiSidebarMenu,
  UiSidebarMenuButton,
  UiSidebarMenuItem,
} from '@/ui/UiSidebar/base'

import { NavMain, type NavMainItem } from './nav-main'
import { NavProjects } from './nav-projects'
import { NavSecondary, type NavSecondaryItem } from './nav-secondary'
import { NavUser } from './nav-user'

const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  navMain: [
    {
      title: 'Playground',
      url: '#',
      icon: ComputerTerminal01Icon,
      isActive: true,
      items: [
        {
          title: 'History',
          url: '#',
        },
        {
          title: 'Starred',
          url: '#',
        },
        {
          title: 'Settings',
          url: '#',
        },
      ],
    },
    {
      title: 'Models',
      url: '#',
      icon: RoboticIcon,
      items: [
        {
          title: 'Genesis',
          url: '#',
        },
        {
          title: 'Explorer',
          url: '#',
        },
        {
          title: 'Quantum',
          url: '#',
        },
      ],
    },
    {
      title: 'Documentation',
      url: '#',
      icon: BookOpen01Icon,
      items: [
        {
          title: 'Introduction',
          url: '#',
        },
        {
          title: 'Get Started',
          url: '#',
        },
        {
          title: 'Tutorials',
          url: '#',
        },
        {
          title: 'Changelog',
          url: '#',
        },
      ],
    },
    {
      title: 'Settings',
      url: '#',
      icon: Settings02Icon,
      items: [
        {
          title: 'General',
          url: '#',
        },
        {
          title: 'Team',
          url: '#',
        },
        {
          title: 'Billing',
          url: '#',
        },
        {
          title: 'Limits',
          url: '#',
        },
      ],
    },
  ] satisfies NavMainItem[],
  navSecondary: [
    {
      title: 'Support',
      url: '#',
      icon: LifebuoyIcon,
    },
    {
      title: 'Feedback',
      url: '#',
      icon: SentIcon,
    },
  ] satisfies NavSecondaryItem[],
  projects: [
    {
      name: 'Design Engineering',
      url: '#',
      icon: FrameIcon,
    },
    {
      name: 'Sales & Marketing',
      url: '#',
      icon: PieChartIcon,
    },
    {
      name: 'Travel',
      url: '#',
      icon: MapsIcon,
    },
  ],
}

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof UiSidebar>) {
  const { translate } = useTranslate()

  return (
    <UiSidebar variant='inset' {...props}>
      <UiSidebarHeader>
        <UiSidebarMenu>
          <UiSidebarMenuItem>
            <UiSidebarMenuButton size='lg' render={<a href='#' />}>
              <div className='bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg'>
                <HugeiconsIcon
                  icon={CommandIcon}
                  strokeWidth={2}
                  className='size-4'
                />
              </div>
              <div className='grid flex-1 text-left text-sm leading-tight'>
                <span className='truncate font-medium'>Acme Inc</span>
                <span className='truncate text-xs'>
                  {translate('Enterprise')}
                </span>
              </div>
            </UiSidebarMenuButton>
          </UiSidebarMenuItem>
        </UiSidebarMenu>
      </UiSidebarHeader>
      <UiSidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
        <NavSecondary items={data.navSecondary} className='mt-auto' />
      </UiSidebarContent>
      <UiSidebarFooter>
        <NavUser />
      </UiSidebarFooter>
    </UiSidebar>
  )
}
