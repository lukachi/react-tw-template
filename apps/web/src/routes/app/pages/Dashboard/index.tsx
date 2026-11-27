import { useTranslate } from '@/localization/utils'
import {
  UiEmpty,
  UiEmptyDescription,
  UiEmptyHeader,
  UiEmptyTitle,
} from '@/ui/UiEmpty/base'

export default function DashboardPage() {
  const { translate } = useTranslate()

  return (
    <UiEmpty className='size-full'>
      <UiEmptyHeader>
        <UiEmptyTitle>{translate('Dashboard')}</UiEmptyTitle>
        <UiEmptyDescription>
          {translate('Your dashboard content will appear here.')}
        </UiEmptyDescription>
      </UiEmptyHeader>
    </UiEmpty>
  )
}
