import { Share2, X, Link, Globe, Phone, Mail, MapPin } from "lucide-react"

const footerLinks = {
  servicios: [
    { label: "Credencial Digital", href: "#" },
    { label: "Portal de Turnos", href: "#" },
    { label: "Video Consulta", href: "#" },
    { label: "Autorizaciones", href: "#" },
  ],
  empresa: [
    { label: "Sobre Nosotros", href: "#" },
    { label: "Planes de Cobertura", href: "#" },
    { label: "Red de Prestadores", href: "#" },
    { label: "Contacto", href: "#" },
  ],
}

const socialLinks = [
  { icon: Share2, href: "#", label: "Facebook" },
  { icon: Link, href: "#", label: "Instagram" },
  { icon: X, href: "#", label: "Twitter / X" },
  { icon: Globe, href: "#", label: "LinkedIn" },
]

const contactInfo = [
  { icon: Phone, text: "0800-555-2623" },
  { icon: Mail, text: "info@cober.com.ar" },
  { icon: MapPin, text: "Buenos Aires, Argentina" },
]

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 pb-12 border-b border-zinc-800">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className="text-xl font-bold text-white">Cober Touch</span>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
              Tu cobertura médica siempre disponible. Parte de Cober Medicina Privada.
            </p>
            <div className="flex gap-2 mt-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Servicios */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-white">Servicios</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.servicios.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-sm text-zinc-400 hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-white">Empresa</h4>
            <ul className="flex flex-col gap-2">
              {footerLinks.empresa.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-sm text-zinc-400 hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-white">Contacto</h4>
            <ul className="flex flex-col gap-2">
              {contactInfo.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2 text-sm text-zinc-400">
                  <Icon className="size-4 shrink-0 text-zinc-500" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-xs text-zinc-500">
            © 2026 Cober Medicina Privada. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {["Términos y Condiciones", "Política de Privacidad", "Legal"].map((item) => (
              <a key={item} href="#" className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
