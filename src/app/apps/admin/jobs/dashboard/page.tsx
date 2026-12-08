import { AdminJobsDashboardQueryPage } from '@/components/pages/apps/admin/jobs/dashboard/admin-jobs-dashboard-page'
import { makeMetaData } from '@/lib/metadata'

export const metadata = makeMetaData('Jobs')

export default function Page() {
  return <AdminJobsDashboardQueryPage />
}
