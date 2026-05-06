import { Play, CheckCircle2 } from "lucide-react"

const benefits = [
  "Interfaz intuitiva y fácil de usar",
  "Acceso rápido a todos tus servicios",
  "Seguridad y privacidad garantizadas",
]

export function VideoSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Conocé Cober Touch en acción
            </h2>
            <p className="text-lg text-muted-foreground max-w-md">
              Mirá cómo la app transforma tu experiencia de salud. Desde la gestión de turnos hasta videoconsultas, todo diseñado para tu comodidad.
            </p>
            <ul className="flex flex-col gap-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: video placeholder */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg rounded-2xl bg-purple-100/60 aspect-video flex items-center justify-center shadow-sm border border-border/30">
              <button
                aria-label="Reproducir video"
                className="flex size-16 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                <Play className="size-7 translate-x-0.5" fill="currentColor" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
