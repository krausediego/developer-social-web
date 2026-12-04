import { createFileRoute } from '@tanstack/react-router'
import { getGetCurrentUserQueryOptions } from '@/lib/api/generated/users/users'
import { m } from '@/lib/paraglide/messages'

export const Route = createFileRoute('/_authenticated/profile')({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(getGetCurrentUserQueryOptions()),
  component: Profile,
})

function Profile() {
  const { github, profile, name } = Route.useLoaderData()
  return (
    <main className="max-w-xl space-y-3 py-5">
      <p className="text-sm text-muted-foreground">{m.profile_title()}</p>
      {github.avatarUrl && (
        <img
          src={github.avatarUrl}
          alt=""
          className="size-14 rounded-full object-cover"
        />
      )}
      <h1 className="text-2xl font-medium tracking-tight">
        {profile.displayName?.trim() || github.name?.trim() || name}
      </h1>
      {github.login && <p className="text-muted-foreground">@{github.login}</p>}
      {profile.bio && <p>{profile.bio}</p>}
      <p className="text-sm text-muted-foreground">
        {profile.visibility === 'public'
          ? m.dashboard_publicProfile()
          : m.dashboard_privateProfile()}
      </p>
    </main>
  )
}
