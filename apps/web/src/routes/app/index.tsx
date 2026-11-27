import { Outlet } from '@tanstack/react-router'

import { useTranslate } from '@/localization/utils'
import {
  UiBreadcrumb,
  UiBreadcrumbItem,
  UiBreadcrumbLink,
  UiBreadcrumbList,
  UiBreadcrumbPage,
  UiBreadcrumbSeparator,
} from '@/ui/UiBreadcrumb/base'
import { UiSeparator } from '@/ui/UiSeparator/base'
import {
  UiSidebarInset,
  UiSidebarProvider,
  UiSidebarTrigger,
} from '@/ui/UiSidebar/base'

import { AppSidebar } from './components/app-sidebar'

export default function AppLayout() {
  const { translate } = useTranslate()

  return (
    <UiSidebarProvider>
      <AppSidebar />
      <UiSidebarInset>
        <header className='flex h-16 shrink-0 items-center gap-2'>
          <div className='flex items-center gap-2 px-4'>
            <UiSidebarTrigger className='text-foreground -ml-1' />
            <UiSeparator
              orientation='vertical'
              className='mr-2 data-[orientation=vertical]:h-4'
            />
            <UiBreadcrumb>
              <UiBreadcrumbList>
                <UiBreadcrumbItem className='hidden md:block'>
                  <UiBreadcrumbLink href='#'>
                    {translate('Building Your Application')}
                  </UiBreadcrumbLink>
                </UiBreadcrumbItem>
                <UiBreadcrumbSeparator className='hidden md:block' />
                <UiBreadcrumbItem>
                  <UiBreadcrumbPage>
                    {translate('Data Fetching')}
                  </UiBreadcrumbPage>
                </UiBreadcrumbItem>
              </UiBreadcrumbList>
            </UiBreadcrumb>
          </div>
        </header>

        <div className='relative flex flex-1 overflow-x-hidden overflow-y-auto'>
          <div className='absolute inset-0'>
            <Outlet />
          </div>
        </div>
      </UiSidebarInset>
    </UiSidebarProvider>
  )
}
