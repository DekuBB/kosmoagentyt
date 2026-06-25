import {
  LayoutDashboard,
  Tv,
  CalendarClock,
  Film,
  FileText,
  Send,
  KeyRound,
  ScrollText,
  Settings,
} from "lucide-react"

export const navItems = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Kanały", href: "/channels", icon: Tv },
  { title: "Harmonogram", href: "/schedule", icon: CalendarClock },
  { title: "Filmy", href: "/videos", icon: Film },
  { title: "Prompt Templates", href: "/prompts", icon: FileText },
  { title: "Telegram", href: "/telegram", icon: Send },
  { title: "API Keys", href: "/api-keys", icon: KeyRound },
  { title: "Logi", href: "/logs", icon: ScrollText },
  { title: "Ustawienia", href: "/settings", icon: Settings },
] as const
