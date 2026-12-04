import { m } from '@/lib/paraglide/messages'

export function DashboardPending() {
  return <p>{m.dashboard_loading()}</p>
}

export function DashboardError() {
  return <p>{m.dashboard_unavailable()}</p>
}
