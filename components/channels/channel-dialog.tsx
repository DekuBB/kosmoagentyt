"use client"

import { useState, useTransition } from "react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { createChannel } from "@/app/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function ChannelDialog() {
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const res = await createChannel(formData)
      if (res?.error) {
        toast.error(res.error)
      } else {
        toast.success("Kanał utworzony")
        setOpen(false)
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <Plus data-icon="inline-start" />
        Nowy kanał
      </DialogTrigger>
      <DialogContent>
        <form action={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Nowy kanał</DialogTitle>
            <DialogDescription>Skonfiguruj kanał YouTube do automatycznej publikacji.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Nazwa kanału</Label>
              <Input id="name" name="name" placeholder="np. Historia Ukryta" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">Opis</Label>
              <Textarea id="description" name="description" placeholder="Tematyka kanału" rows={2} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="niche">Nisza</Label>
                <Input id="niche" name="niche" placeholder="np. Historia" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="language">Język</Label>
                <Select name="language" defaultValue="pl">
                  <SelectTrigger id="language">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="pl">Polski</SelectItem>
                      <SelectItem value="en">Angielski</SelectItem>
                      <SelectItem value="de">Niemiecki</SelectItem>
                      <SelectItem value="es">Hiszpański</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="youtube_channel_id">YouTube Channel ID</Label>
                <Input id="youtube_channel_id" name="youtube_channel_id" placeholder="UC..." />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="default_status">Domyślna widoczność</Label>
                <Select name="default_status" defaultValue="private">
                  <SelectTrigger id="default_status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="private">Prywatny</SelectItem>
                      <SelectItem value="unlisted">Niepubliczny</SelectItem>
                      <SelectItem value="public">Publiczny</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div className="flex flex-col">
                <Label htmlFor="active">Aktywny</Label>
                <span className="text-xs text-muted-foreground">Włącz automatyczną publikację</span>
              </div>
              <Switch id="active" name="active" defaultChecked />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={pending}>
              {pending ? "Tworzenie..." : "Utwórz kanał"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
