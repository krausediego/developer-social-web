import { createFileRoute } from '@tanstack/react-router'
import {
  getGetCurrentUserQueryOptions,
  useGetCurrentUser,
} from '@/lib/api/generated/users/users'
import { m } from '@/lib/paraglide/messages'
import { DashboardMetrics } from '@/modules/dashboard/components/dashboard-metrics'
import { DashboardHeader } from '@/modules/dashboard/components/dashboard-header'
import {
  DashboardError,
  DashboardPending,
} from '@/modules/dashboard/components/dashboard-route-states'

export const Route = createFileRoute('/_authenticated/dashboard/')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(getGetCurrentUserQueryOptions()),
  pendingComponent: DashboardPending,
  errorComponent: DashboardError,
  component: RouteComponent,
})

function RouteComponent() {
  const initialData = Route.useLoaderData()
  const { data } = useGetCurrentUser({
    query: { initialData },
  })

  return (
    <main>
      <DashboardHeader user={data} />
      {data.profile.visibility === 'private' ? (
        <p className="py-5 text-sm text-muted-foreground">
          {m.dashboard_privateMetrics()}
        </p>
      ) : data.github.login ? (
        <DashboardMetrics login={data.github.login} />
      ) : (
        <p className="py-5 text-sm text-muted-foreground">
          {m.dashboard_metricsUnavailable()}
        </p>
      )}
    </main>
  )
}
