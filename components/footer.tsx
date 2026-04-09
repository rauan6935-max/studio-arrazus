import Link from "next/link"
import { Instagram, Phone, MapPin, Clock, Mail } from "lucide-react"

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

export function Footer() {
  return (
    <footer id="contato" className="bg-card border-t border-border/30">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span
                className="text-4xl text-primary"
                style={{ fontFamily: 'var(--font-great-vibes)' }}
              >
                SA
              </span>
              <div>
                <span className="text-xs tracking-[0.3em] text-primary uppercase">Studio</span>
                <p className="text-lg font-semibold tracking-wider text-foreground">ARRAZUS</p>
              </div>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed mb-6">
              Beleza, autoestima e cuidado em um só lugar. 
              Realce o que você tem de melhor.
            </p>
            <div className="flex items-center gap-4">
              <Link 
                href="https://www.instagram.com/studioarrazus.esteticaebeleza/" 
                target="_blank"
                className="text-primary hover:text-primary/80 transition-colors"
                aria-label="Studio Arrazus | Beleza & Estética"
                title="Studio Arrazus | Beleza & Estética"
              >
                <Instagram className="w-6 h-6" />
              </Link>
              <Link 
                href="https://wa.me/5549991490120" 
                target="_blank"
                className="text-primary hover:text-primary/80 transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-6 h-6" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-foreground font-medium tracking-wider mb-6">NAVEGAÇÃO</h3>
            <ul className="space-y-3">
              {["Home", "Sobre", "Serviços", "Profissionais", "Galeria", "Contato"].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-foreground/60 hover:text-primary transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-foreground font-medium tracking-wider mb-6">SERVIÇOS</h3>
            <ul className="space-y-3">
              {[
                "Corte & Styling",
                "Coloração & Mechas",
                "Design de Sobrancelhas",
                "Maquiagem",
                "Tratamentos Capilares",
                "Lash Design",
              ].map((service) => (
                <li key={service}>
                  <span className="text-foreground/60 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-foreground font-medium tracking-wider mb-6">CONTATO</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <span className="text-foreground/60 text-sm">
                  Estrada Vereador Onildo Lemos 2034
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <Link 
                  href="https://wa.me/5549991490120"
                  target="_blank"
                  className="text-foreground/60 text-sm hover:text-primary transition-colors"
                >
                  +55 49 99149-0120
                </Link>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <Link 
                  href="mailto:studio.arrazus.estetica@gmail.com"
                  className="text-foreground/60 text-sm hover:text-primary transition-colors"
                >
                  studio.arrazus.estetica@gmail.com
                </Link>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary mt-0.5" />
                <span className="text-foreground/60 text-sm">
                  Seg - Sex: 09:00 - 20:00<br />
                  Sáb: 09:00 - 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/30">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-foreground/50 text-sm">
              © 2024 Studio Arrazus. Todos os direitos reservados.
            </p>
            <p className="text-foreground/50 text-sm">
              Desenvolvido com ♥ para realçar sua beleza
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
