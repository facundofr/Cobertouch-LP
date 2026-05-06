"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Cómo descargo Cober Touch?",
    answer:
      "Podés descargar Cober Touch desde el App Store (iOS) o Google Play (Android). Buscá 'Cober Touch' y descargá la app de forma gratuita.",
  },
  {
    question: "¿Necesito estar afiliado a Cober para usar la app?",
    answer:
      "Sí, para acceder a todos los servicios de Cober Touch debés ser afiliado de Cober Medicina Privada. Si no sos afiliado, podés contactarnos para conocer nuestros planes.",
  },
  {
    question: "¿La credencial digital tiene el mismo valor que la física?",
    answer:
      "Sí, la credencial digital de Cober Touch tiene exactamente el mismo valor legal que la credencial física. Es aceptada en todos los prestadores de la red.",
  },
  {
    question: "¿Puedo sacar turnos para toda mi familia?",
    answer:
      "Sí, desde Cober Touch podés gestionar turnos para todos los miembros de tu grupo familiar asociados a tu número de socio.",
  },
  {
    question: "¿Las videoconsultas tienen costo adicional?",
    answer:
      "El costo de las videoconsultas depende de tu plan de cobertura. Podés consultar los detalles en la sección de tu perfil dentro de la app o contactar a nuestro equipo de atención.",
  },
  {
    question: "¿Cómo funciona el chatbot de asistencia?",
    answer:
      "El chatbot de Cober Touch está disponible las 24 horas, los 7 días de la semana. Podés consultarle sobre horarios, trámites, prestadores y cualquier duda general. Para consultas médicas específicas, te derivará con un profesional.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="bg-gray-50/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Preguntas Frecuentes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Encontrá respuestas a las consultas más comunes sobre Cober Touch.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="rounded-xl border border-border/60 bg-white shadow-sm overflow-hidden">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-border/40 last:border-b-0"
              >
                <AccordionTrigger className="px-6 py-5 text-left font-medium text-foreground hover:no-underline hover:bg-muted/30 transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
