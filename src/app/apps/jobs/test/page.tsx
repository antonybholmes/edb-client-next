import MODULE_INFO from '@/components/pages/apps/jobs/test/manifest.json'
import { TestJobQueryPage } from '@/components/pages/apps/jobs/test/test-job-page'
import { makeMetaDataFromModule } from '@/lib/metadata'

export const metadata = makeMetaDataFromModule(MODULE_INFO)

export default function Page() {
  return <TestJobQueryPage />
}
