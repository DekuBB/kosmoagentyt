import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, Mic, Clapperboard, Film, ImageIcon, Youtube, CheckCircle2 } from "lucide-react"
import { ChevronRight } from "lucide-react"

const steps = [
  { label: "Gemini", sub: "Scenariusz", icon: Sparkles },
  { label: "Edge TTS", sub: "Lektor", icon: Mic },
  { label: "Pexels", sub: "Materiały", icon: Clapperboard },
  { label: "MoviePy", sub: "Render + FFmpeg", icon: Film },
  { label: "Thumbnail", sub: "Miniatura AI", icon: ImageIcon },
  { label: "YouTube", sub: "Upload", icon: Youtube },
  { label: "Publikacja", sub: "Gotowe", icon: CheckCircle2 },
]

export function PipelineDiagram() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pipeline generowania filmu</CardTitle>
        <CardDescription>Automatyczny przepływ od pomysłu do publikacji na YouTube</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-stretch gap-2">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-2">
              <div className="flex min-w-[104px] flex-col items-center gap-1.5 rounded-lg border bg-muted/40 px-3 py-3 text-center">
                <div className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <step.icon className="size-4.5" />
                </div>
                <span className="text-sm font-medium leading-none">{step.label}</span>
                <span className="text-[11px] text-muted-foreground">{step.sub}</span>
              </div>
              {i < steps.length - 1 ? (
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
              ) : null}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
