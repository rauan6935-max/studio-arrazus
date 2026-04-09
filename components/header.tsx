"use client"

import { useState } from "react"
import Link from "next/link"
import { Instagram, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Profissionais", href: "#profissionais" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
]

// WhatsApp Icon Component
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false)
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
            <div className="relative">
              <span 
                className="text-5xl text-primary transition-all duration-500 group-hover:drop-shadow-[0_0_12px_rgba(212,175,55,0.4)]" 
                style={{ fontFamily: 'var(--font-cursive)' }}
              >
                SA
              </span>
            </div>
            <div className="hidden sm:block">
              <span className="text-[9px] tracking-[0.5em] text-primary/80 uppercase font-light block">Studio</span>
              <p 
                className="text-lg tracking-[0.25em] text-foreground font-normal"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                ARRAZUS
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-[11px] tracking-[0.2em] uppercase text-foreground/60 hover:text-primary transition-colors duration-500 font-light relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-primary after:transition-all after:duration-500 hover:after:w-full"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-6">
            {/* Social Icons */}
            <div className="hidden md:flex items-center gap-4">
              <Link 
                href="https://www.instagram.com/studioarrazus.esteticaebeleza/" 
                target="_blank"
                className="text-primary/80 hover:text-primary transition-all duration-300 hover:scale-110"
                aria-label="Studio Arrazus | Beleza & Estética"
                title="Studio Arrazus | Beleza & Estética"
              >
                <Instagram className="w-[18px] h-[18px]" />
              </Link>
              <Link 
                href="https://wa.me/5549991490120" 
                target="_blank"
                className="text-primary/80 hover:text-primary transition-all duration-300 hover:scale-110"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />
              </Link>
            </div>

            {/* CTA Button */}
            <Button
              onClick={() => scrollToSection("#agendamento")}
              className="hidden sm:flex bg-transparent border border-primary/60 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-500 text-[10px] tracking-[0.2em] px-6 py-5 rounded-none font-light"
            >
              AGENDAR HORÁRIO
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-foreground/80 hover:text-primary transition-colors"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background/98 backdrop-blur-md border-t border-border/20">
          <nav className="container mx-auto px-6 py-8 flex flex-col gap-6">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-left text-[11px] tracking-[0.2em] uppercase text-foreground/60 hover:text-primary transition-colors py-2 font-light"
              >
                {item.label}
              </button>
            ))}
            <div className="flex items-center gap-5 py-4 border-t border-border/20">
              <Link 
                href="https://www.instagram.com/studioarrazus.esteticaebeleza/" 
                target="_blank"
                className="text-primary/80 hover:text-primary transition-colors"
                aria-label="Studio Arrazus | Beleza & Estética"
                title="Studio Arrazus | Beleza & Estética"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link 
                href="https://wa.me/5549991490120" 
                target="_blank"
                className="text-primary/80 hover:text-primary transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </Link>
            </div>
            <Button
              onClick={() => scrollToSection("#agendamento")}
              className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90 text-[10px] tracking-[0.2em] py-6 rounded-none"
            >
              AGENDAR HORÁRIO
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
