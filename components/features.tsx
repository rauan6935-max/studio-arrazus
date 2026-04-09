import { Diamond, Award, Star, Sparkles } from "lucide-react"

const features = [
  {
    icon: Diamond,
    title: "Atendimento",
    subtitle: "Exclusivo",
  },
  {
    icon: Award,
    title: "Profissionais",
    subtitle: "Qualificados",
  },
  {
    icon: Star,
    title: "Produtos",
    subtitle: "Premium",
  },
  {
    icon: Sparkles,
    title: "Resultados que",
    subtitle: "Transformam",
  },
]

export function Features() {
  return (
    <section className="py-20 bg-card/80 border-t border-b border-border/20">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 border border-primary/30 group-hover:border-primary group-hover:bg-primary/5 transition-all duration-500">
                <feature.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="text-[11px] tracking-[0.25em] uppercase text-foreground/90 font-light">
                {feature.title}
              </h3>
              <p className="text-[11px] tracking-[0.2em] uppercase text-foreground/50 font-light mt-1">
                {feature.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
