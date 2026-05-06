import { Card, CardContent } from "@/components/ui/card"
import { CreditCard, Users, Calendar, FileText, Video, MessageCircle } from "lucide-react"

const services = [
  {
    icon: CreditCard,
    title: "Credencial Digital",
    description: "Accedé a tu credencial digital desde cualquier lugar. Sin plástico, sin preocupaciones.",
  },
  {
    icon: Users,
    title: "Mi cartilla",
    description: "Encontrá médicos y centros de atención cercanos. Buscá por especialidad o ubicación.",
  },
  {
    icon: Calendar,
    title: "Portal de turnos",
    description: "Gestioná tus turnos médicos de forma rápida y sencilla. Recibí recordatorios automáticos.",
  },
  {
    icon: FileText,
    title: "Autorizaciones",
    description: "Solicitá y seguí el estado de tus autorizaciones en tiempo real desde la app.",
  },
  {
    icon: Video,
    title: "Video Consulta",
    description: "Conectate con profesionales de la salud sin salir de casa. Atención médica a distancia.",
  },
  {
    icon: MessageCircle,
    title: "Chatbot",
    description: "Respondemos tus consultas 24/7. Asistencia inmediata cuando la necesités.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="bg-gray-50/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Todo lo que necesitás en una sola app
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Descubrí todas las funcionalidades que Cober Touch tiene para ofrecerte.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="border border-border/60 shadow-sm bg-white">
              <CardContent className="flex flex-col gap-4 p-7">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="size-5 text-primary" />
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
