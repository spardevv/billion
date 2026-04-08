import { useEffect, useRef } from "react"

const services = [
  {
    number: "I",
    title: "Posicionamento de Marca",
    description:
      "Estratégias de branding que estabelecem autoridade e diferenciação no mercado imobiliário.",
  },
  {
    number: "II",
    title: "Inteligência de Mercado",
    description:
      "Análise aprofundada de dados e tendências para decisões estratégicas fundamentadas.",
  },
  {
    number: "III",
    title: "Marketing Digital",
    description:
      "Campanhas digitais sofisticadas que conectam empreendimentos aos compradores ideais.",
  },
  {
    number: "IV",
    title: "Planejamento Estratégico",
    description:
      "Roadmaps personalizados para crescimento sustentável e posicionamento premium.",
  },
]

const Services = () => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 }
    )
    const children = ref.current?.querySelectorAll(".reveal")
    children?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="bg-card py-32">
      <div ref={ref} className="container mx-auto px-6">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-12 flex items-center gap-4 opacity-0">
            <div className="h-px w-12 bg-primary" />
            <span className="font-body text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Serviços
            </span>
          </div>

          <h2
            className="reveal mb-20 font-heading text-3xl leading-tight text-foreground opacity-0 md:text-5xl"
            style={{ animationDelay: "0.2s" }}
          >
            Pilares da nossa
            <br />
            <span className="text-primary italic">estratégia.</span>
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service, i) => (
              <div
                key={service.number}
                className="reveal group rounded-2xl border border-border bg-background p-8 opacity-0 transition-all duration-500 hover:border-primary/30 hover:shadow-lg"
                style={{ animationDelay: `${0.3 + i * 0.15}s` }}
              >
                <span className="font-heading text-3xl text-primary/30 transition-colors duration-500 group-hover:text-primary/60">
                  {service.number}
                </span>
                <h3 className="mt-4 mb-3 font-heading text-xl text-foreground">
                  {service.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
