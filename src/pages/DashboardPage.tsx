import { useAuth } from "@contexts"

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Overview</h1>
      <p className="text-sm text-muted-foreground">
        Welcome back{user ? `, ${user.name}` : ""}. sds
      </p>
    </div>
  )
}
