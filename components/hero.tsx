"use client"

import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.3) 100%), url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop')`,
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-2xl">
          {/* Small decorative line */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-px bg-gradient-to-r from-primary to-primary/30" />
            <span className="text-primary/90 text-[11px] tracking-[0.4em] font-light uppercase">Beleza & Elegância</span>
          </div>

          {/* Main Heading */}
          <h1 className="mb-8">
            <span 
              className="block text-4xl md:text-5xl lg:text-[3.5rem] font-light tracking-[0.08em] text-foreground leading-tight"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              SEU MOMENTO,
            </span>
            <span
              className="block text-primary mt-2"
              style={{ fontFamily: 'var(--font-cursive)', fontSize: 'clamp(2.5rem, 6vw, 4rem)' }}
            >
              Sua Melhor Versão
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-foreground/60 text-base md:text-lg leading-relaxed mb-10 max-w-md tracking-wide font-light">
            Beleza, autoestima e cuidado em um só lugar.
            <br />
            <span className="text-foreground/50">Realce o que você tem de melhor.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-6">
            <Button
              onClick={() => scrollToSection("#agendamento")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-7 text-[11px] tracking-[0.25em] font-medium rounded-none"
            >
              AGENDAR HORÁRIO
            </Button>
            <button className="flex items-center gap-4 text-foreground/70 hover:text-primary transition-colors duration-500 group">
              <span className="w-14 h-14 rounded-full border border-foreground/20 flex items-center justify-center group-hover:border-primary/60 group-hover:bg-primary/5 transition-all duration-500">
                <Play className="w-4 h-4 ml-0.5" />
              </span>
              <span className="text-[11px] tracking-[0.2em] uppercase font-light">Ver Vídeo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right side logo overlay (visible on larger screens) */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:block opacity-15">
        <div className="text-center">
          <span
            className="text-[10rem] text-primary"
            style={{ fontFamily: 'var(--font-cursive)' }}
          >
            SA
          </span>
          <div className="mt-4 space-y-1">
            <span className="text-[10px] tracking-[0.5em] text-primary/80 uppercase block font-light">Studio</span>
            <span 
              className="text-2xl tracking-[0.25em] text-foreground/80 block"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              ARRAZUS
            </span>
          </div>
        </div>
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/50 to-transparent" />
    </section>
  )
}
