import { JobsDashboardQueryPage } from '@/components/pages/apps/jobs/dashboard/jobs-dashboard-page'
import { makeMetaData } from '@/lib/metadata'

export const metadata = makeMetaData('Jobs')

export default function Page() {
  return <JobsDashboardQueryPage />
}
