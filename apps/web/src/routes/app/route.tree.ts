import { Route as dashboardRoute } from '@/routes/app/pages/Dashboard/route'
import { appIndexRoute, appLayoutRoute } from '@/routes/app/route'

export const appTree = appLayoutRoute.addChildren([
  appIndexRoute,
  dashboardRoute,
])
