"use client"

import Image from "next/image"

const professionals = [
  {
    name: "Rafaela Lash",
    role: "Especialista em Lash Design",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-E0qPvWSDDyedwDu82MygrsFaXlCVJD.png",
  },
  {
    name: "Ruan",
    role: "Cabeleireiro",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-rDDuAFuwT8QTNYbJJyZln5GoCU2Ui5.png",
  },
  {
    name: "Rafaela Esteticista",
    role: "Esteticista",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-r5ODQliUOzwoxUk7TGHpvIaLEDA4qg.png",
  },
  {
    name: "Djesilyn",
    role: "Manicure e Pedicure",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-1gPuLdW6aLicthKod4VpLfPkxCD4Is.png",
  },
  {
    name: "Josiane",
    role: "Manicure e Pedicure",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=400&auto=format&fit=crop",
  },
]

export function Professionals() {
  return (
    <section id="profissionais" className="py-28 bg-gradient-to-b from-background via-card/50 to-background">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
            <h2 
              className="text-3xl md:text-4xl font-light tracking-[0.15em] text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              NOSSAS PROFISSIONAIS
            </h2>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>
          <p className="text-foreground/50 tracking-[0.25em] text-[11px] font-light uppercase">
            Talento, paixão e cuidado para realçar a sua beleza
          </p>
        </div>

        {/* Professionals Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8">
          {professionals.map((professional, index) => (
            <div key={index} className="text-center group">
              {/* Circular Image */}
              <div className="relative mx-auto w-40 h-40 md:w-48 md:h-48 mb-8">
                {/* Gold border ring */}
                <div className="absolute inset-0 rounded-full border border-primary/20 group-hover:border-primary/60 transition-all duration-700" />
                <div className="absolute inset-2 rounded-full border border-primary/10 group-hover:border-primary/30 transition-all duration-700 delay-100" />
                
                {/* Image container */}
                <div className="absolute inset-4 rounded-full overflow-hidden">
                  <Image
                    src={professional.image}
                    alt={professional.name}
                    fill
                    className="object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                </div>
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-[0_0_40px_rgba(212,175,55,0.15)]" />
              </div>

              {/* Name */}
              <h3
                className="text-2xl md:text-3xl text-primary mb-3"
                style={{ fontFamily: 'var(--font-cursive)' }}
              >
                {professional.name}
              </h3>

              {/* Role */}
              <p className="text-[9px] text-foreground/50 tracking-[0.3em] uppercase font-light">
                {professional.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
