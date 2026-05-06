import { Button } from "@/components/ui/button"
import { CreditCard, Calendar, FileText, Video } from "lucide-react"

const features = [
  { icon: CreditCard, label: "Credencial digital" },
  { icon: Calendar, label: "Turnos" },
  { icon: FileText, label: "Autorizaciones" },
  { icon: Video, label: "Videoconsultas" },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-purple-50/30 to-purple-100/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-foreground sm:text-6xl">
              Tu cobertura médica siempre a mano
            </h1>
            <p className="max-w-md text-lg text-muted-foreground">
              Accedé a todos los servicios de Cober desde tu celular estés donde estés.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {features.map(({ icon: Icon, label }) => (
                <span key={label} className="flex items-center gap-1.5 text-sm text-primary font-medium">
                  <Icon className="size-4 shrink-0" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Right content */}
          <div className="flex flex-col items-center gap-6 lg:items-end">
            {/* App mockup placeholder */}
            <div className="w-full max-w-sm rounded-2xl bg-white/60 border border-border/50 shadow-lg overflow-hidden aspect-[9/16] sm:aspect-[3/4] flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 p-8 text-center">
                <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <CreditCard className="size-8 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Cober Touch App Interface</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-end">
              <Button
                size="lg"
                className="rounded-full bg-primary px-8 font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Quiero mi cobertura
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-2 border-foreground/20 px-8 font-semibold hover:bg-muted"
              >
                Conocer más
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
