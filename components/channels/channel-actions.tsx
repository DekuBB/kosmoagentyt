"use client"

import { useTransition } from "react"
import { MoreVertical, Power, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { deleteChannel, toggleChannelActive } from "@/app/actions"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ChannelActions({ id, active }: { id: number; active: boolean }) {
  const [pending, startTransition] = useTransition()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" disabled={pending} />}>
        <MoreVertical className="size-4" />
        <span className="sr-only">Akcje kanału</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() =>
              startTransition(async () => {
                await toggleChannelActive(id, !active)
                toast.success(active ? "Kanał wstrzymany" : "Kanał aktywowany")
              })
            }
          >
            <Power />
            {active ? "Wstrzymaj" : "Aktywuj"}
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={() =>
              startTransition(async () => {
                await deleteChannel(id)
                toast.success("Kanał usunięty")
              })
            }
          >
            <Trash2 />
            Usuń kanał
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
