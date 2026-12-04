import { useProfilesControllerFindPublicProfile } from '@/lib/api/generated/profiles/profiles'
import { m } from '@/lib/paraglide/messages'
import { getLocale } from '@/lib/paraglide/runtime'
import { cn } from '@/lib/utils'

export function DashboardMetrics({ login }: { login: string }) {
  const { data, isError } = useProfilesControllerFindPublicProfile(login)
  if (!data) {
    return (
      <p className="py-5 text-sm text-muted-foreground" role="status">
        {isError
          ? m.dashboard_metricsUnavailable()
          : m.dashboard_metricsLoading()}
      </p>
    )
  }

  const { stats } = data
  const metrics = [
    {
      label: m.dashboard_commits(),
      count: stats.totalCommits,
      detail: m.dashboard_changes(),
    },
    {
      label: m.dashboard_pullRequests(),
      count: stats.totalPullRequests,
      detail: m.dashboard_prOpened(),
    },
    {
      label: m.dashboard_issues(),
      count: stats.totalIssues,
      detail: m.dashboard_issuesOpened(),
    },
    {
      label: m.dashboard_reviews(),
      count: stats.totalReviews,
      detail: m.dashboard_submitted(),
    },
  ]
  const number = new Intl.NumberFormat(getLocale())

  return (
    <dl className="grid gap-y-5 border-b py-5 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ label, count, detail }, index) => (
        <div
          key={label}
          className="min-w-0 sm:px-5 sm:odd:pl-0 sm:even:border-l xl:border-l xl:pl-5 xl:odd:pl-5 xl:first:border-0 xl:first:pl-0"
        >
          <dt className="flex flex-wrap items-center justify-between gap-x-2 text-sm text-muted-foreground">
            {label}
            <span className="text-[10px] uppercase tracking-wide">
              {m.dashboard_allTime()}
            </span>
          </dt>
          <dd className="mt-2 flex flex-wrap items-baseline gap-x-2">
            <span
              className={cn(
                'font-mono text-3xl leading-none tracking-tight tabular-nums',
                index === 0 && 'text-primary',
              )}
            >
              {number.format(count)}
            </span>
            <span className="text-xs text-muted-foreground">{detail}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
