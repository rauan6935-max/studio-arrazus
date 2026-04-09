export function About() {
  return (
    <section id="sobre" className="py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* SA Logo */}
          <div className="relative flex items-center justify-center">
            <div className="relative aspect-square w-full max-w-lg bg-gradient-to-br from-card via-background to-card border border-border/20 flex items-center justify-center">
              {/* Decorative elements */}
              <div className="absolute inset-10 border border-primary/15" />
              <div className="absolute inset-16 border border-primary/10" />
              
              {/* SA Logo */}
              <div className="text-center">
                <span 
                  className="text-[10rem] md:text-[14rem] text-primary drop-shadow-[0_0_60px_rgba(212,175,55,0.2)]"
                  style={{ fontFamily: 'var(--font-cursive)' }}
                >
                  SA
                </span>
                <div className="mt-6 space-y-2">
                  <span className="text-[10px] tracking-[0.6em] text-primary/70 uppercase block font-light">Studio</span>
                  <p 
                    className="text-2xl tracking-[0.35em] text-foreground/90"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    ARRAZUS
                  </p>
                </div>
              </div>
              
              {/* Corner accents */}
              <div className="absolute top-6 left-6 w-10 h-10 border-l border-t border-primary/30" />
              <div className="absolute top-6 right-6 w-10 h-10 border-r border-t border-primary/30" />
              <div className="absolute bottom-6 left-6 w-10 h-10 border-l border-b border-primary/30" />
              <div className="absolute bottom-6 right-6 w-10 h-10 border-r border-b border-primary/30" />
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-px bg-gradient-to-r from-primary to-primary/30" />
              <span className="text-primary/80 text-[10px] tracking-[0.4em] font-light uppercase">Sobre Nós</span>
            </div>

            <h2 className="mb-8">
              <span 
                className="text-3xl md:text-4xl font-light tracking-[0.08em] text-foreground block leading-tight"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                UM ESPAÇO DEDICADO À
              </span>
              <span
                className="text-primary block mt-3"
                style={{ fontFamily: 'var(--font-cursive)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}
              >
                Sua Beleza
              </span>
            </h2>

            <p className="text-foreground/50 leading-relaxed mb-6 text-[15px] font-light tracking-wide">
              O Studio Arrazus nasceu do sonho de criar um espaço onde beleza, 
              autoestima e cuidado se encontram. Transformamos a vida de nossos 
              clientes, realçando o que cada um tem de mais bonito.
            </p>

            <p className="text-foreground/50 leading-relaxed mb-12 text-[15px] font-light tracking-wide">
              Nossa equipe de profissionais altamente qualificados está sempre atualizada 
              com as últimas tendências e técnicas do mercado, garantindo resultados 
              excepcionais e uma experiência única de cuidado pessoal.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-10 border-t border-border/20">
              <div className="text-center">
                <span 
                  className="text-4xl md:text-5xl font-extralight text-primary"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  5k+
                </span>
                <p className="text-[9px] text-foreground/40 tracking-[0.25em] mt-3 uppercase font-light">Clientes<br />Satisfeitos</p>
              </div>
              <div className="text-center">
                <span 
                  className="text-4xl md:text-5xl font-extralight text-primary"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  5+
                </span>
                <p className="text-[9px] text-foreground/40 tracking-[0.25em] mt-3 uppercase font-light">Profissionais<br />Especialistas</p>
              </div>
              <div className="text-center">
                <span 
                  className="text-4xl md:text-5xl font-extralight text-primary"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  20+
                </span>
                <p className="text-[9px] text-foreground/40 tracking-[0.25em] mt-3 uppercase font-light">Serviços<br />Exclusivos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
