import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { ShieldCheck } from "lucide-react"

export function DashboardHeader({
  title,
  description,
  action,
}: {
  title: string
  description?: string
  action?: React.ReactNode
}) {
  return (
    <header className="sticky top-0 z-10 flex flex-col gap-3 border-b bg-background/80 px-4 py-3 backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <Separator orientation="vertical" className="h-6" />
        <div className="flex min-w-0 flex-1 flex-col">
          <h1 className="truncate text-lg font-semibold tracking-tight">{title}</h1>
          {description ? <p className="truncate text-sm text-muted-foreground">{description}</p> : null}
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="hidden gap-1.5 sm:inline-flex">
            <ShieldCheck className="size-3.5" />
            Administrator
          </Badge>
          <ThemeToggle />
        </div>
        {action ? <div className="hidden md:block">{action}</div> : null}
      </div>
      {action ? <div className="md:hidden">{action}</div> : null}
    </header>
  )
}
