import { AdminUserDashboardQueryPage } from '@/components/pages/apps/admin/users/dashboard/user-dashboard-page'
import { makeMetaData } from '@/lib/metadata'

export const metadata = makeMetaData('Users')

export default function Page() {
  return <AdminUserDashboardQueryPage />
}
