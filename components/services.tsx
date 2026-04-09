import { Scissors, Sparkles, Eye, Brush, Heart, Crown } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Corte & Styling",
    description: "Cortes modernos e clássicos com técnicas exclusivas para realçar sua beleza.",
    price: "A partir de R$ 80",
  },
  {
    icon: Sparkles,
    title: "Coloração & Mechas",
    description: "Transformação de cor com produtos premium e técnicas avançadas.",
    price: "A partir de R$ 150",
  },
  {
    icon: Eye,
    title: "Design de Sobrancelhas",
    description: "Modelagem perfeita para harmonizar e valorizar seu olhar.",
    price: "A partir de R$ 60",
  },
  {
    icon: Brush,
    title: "Maquiagem",
    description: "Make profissional para eventos especiais ou dia a dia.",
    price: "A partir de R$ 120",
  },
  {
    icon: Heart,
    title: "Tratamentos Capilares",
    description: "Hidratação, reconstrução e tratamentos personalizados.",
    price: "A partir de R$ 100",
  },
  {
    icon: Crown,
    title: "Lash Design",
    description: "Extensão e lifting de cílios para um olhar marcante.",
    price: "A partir de R$ 180",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-28 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
            <h2 
              className="text-3xl md:text-4xl font-light tracking-[0.15em] text-foreground"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              NOSSOS SERVIÇOS
            </h2>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>
          <p className="text-foreground/50 tracking-[0.2em] text-[11px] font-light uppercase max-w-lg mx-auto">
            Experiências exclusivas para transformar e realçar sua beleza
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-10 bg-card/50 border border-border/20 hover:border-primary/40 transition-all duration-700 relative overflow-hidden"
            >
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="relative">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 mb-8 border border-primary/20 group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-500">
                  <service.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 
                  className="text-xl text-foreground mb-4 tracking-wide font-light"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-foreground/45 text-sm leading-relaxed mb-6 font-light">
                  {service.description}
                </p>

                {/* Price */}
                <p className="text-primary text-[13px] tracking-[0.1em] font-light">
                  {service.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
