import { CreateEmptyState } from '../../components/CreateEmptyState'
import { PageHeader } from '../../components/PageHeader'

export function CreatePage() {
  return (
    <div className="flex h-full flex-col">
      <PageHeader
        eyebrow="Create"
        title="Reserved for the studio layer"
        description="The production surface stays intentionally empty until drafting, repurposing, and approval workflows are connected."
      />
      <div className="px-5 py-6 sm:px-7 lg:px-8 lg:py-8">
        <CreateEmptyState />
      </div>
    </div>
  )
}
