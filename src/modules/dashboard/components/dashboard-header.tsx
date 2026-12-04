import { Link } from '@tanstack/react-router'
import { formatInTimeZone } from 'date-fns-tz'
import { ArrowUpRight, GitBranch } from 'lucide-react'
import { Avatar } from 'radix-ui'
import type { UserResponseDto } from '@/lib/api/model'
import { Button } from '@/components/ui/button'
import { m } from '@/lib/paraglide/messages'

type DashboardHeaderProps = {
  user: UserResponseDto
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const { github, profile } = user
  const displayName =
    profile.displayName?.trim() || github.name?.trim() || user.name
  const words = displayName.trim().split(/\s+/)
  const initials = [words[0], ...(words.length > 1 ? words.slice(-1) : [])]
    .map((word) => Array.from(word)[0])
    .join('')
    .toUpperCase()
  const connected = Boolean(github.id || github.login)
  const isPublic = profile.visibility === 'public'
  const profileButtonContent = (
    <>
      {m.dashboard_viewPublicProfile()}
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </>
  )
  const hour = Number(formatInTimeZone(new Date(), profile.timezone, 'H'))
  const greeting =
    hour < 12
      ? m.dashboard_greeting_morning()
      : hour < 18
        ? m.dashboard_greeting_afternoon()
        : m.dashboard_greeting_evening()

  return (
    <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-b py-5 sm:py-8 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
      <div aria-hidden="true" className="relative">
        <Avatar.Root className="flex size-12 overflow-hidden rounded-full border border-primary/25 bg-primary/15 sm:size-14">
          <Avatar.Image
            src={github.avatarUrl || undefined}
            alt=""
            className="size-full object-cover"
          />
          <Avatar.Fallback className="m-auto font-semibold text-primary">
            {initials}
          </Avatar.Fallback>
        </Avatar.Root>
        {connected && (
          <span className="absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-background bg-primary" />
        )}
      </div>

      <div className="min-w-0 space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {github.login && (
            <a
              href={`https://github.com/${encodeURIComponent(github.login)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-0 items-center gap-1.5 rounded-sm hover:text-foreground hover:underline focus-visible:outline-2"
            >
              <GitBranch aria-hidden="true" className="size-3.5 shrink-0" />
              <span className="truncate">@{github.login}</span>
            </a>
          )}
          {connected && (
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-primary"
              />
              {m.dashboard_githubConnected()}
            </span>
          )}
          <span>
            {isPublic
              ? m.dashboard_publicProfile()
              : m.dashboard_privateProfile()}
          </span>
        </div>
        <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">
          {greeting} <span className="text-primary">{words[0]}.</span>
        </h1>
        <p className="text-sm text-muted-foreground">
          {m.dashboard_activityIntro()}
        </p>
      </div>

      <Button
        asChild={isPublic}
        disabled={!isPublic}
        variant="ghost"
        className="col-start-2 justify-self-end text-muted-foreground sm:col-start-3"
      >
        {isPublic ? (
          <Link to="/profile">{profileButtonContent}</Link>
        ) : (
          profileButtonContent
        )}
      </Button>
    </header>
  )
}
