import { Card, CardContent } from "@/components/ui/card"
import { Download, LogIn, Smartphone } from "lucide-react"

const steps = [
  {
    icon: Download,
    title: "Descargá la app",
    description: "Disponible en App Store y Google Play para todos tus dispositivos.",
  },
  {
    icon: LogIn,
    title: "Iniciá sesión",
    description: "Ingresá con tu número de socio y accedé a todos tus servicios.",
  },
  {
    icon: Smartphone,
    title: "Ya podés disfrutar",
    description: "Llevá tu cobertura siempre con vos, estés donde estés.",
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Cómo funciona
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            En solo 3 simples pasos, comenzá a disfrutar de todos los beneficios de Cober Touch.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="border border-border/60 shadow-sm">
              <CardContent className="flex flex-col gap-4 p-7">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary">
                  <Icon className="size-6 text-white" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-bold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
