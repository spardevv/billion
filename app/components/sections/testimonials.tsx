import { useEffect, useRef } from "react"
import mariaImg from "../../assets/maria.jpg"
import robertoImg from "../../assets/roberto.jpg"
import anaImg from "../../assets/anaclara.jpg"

const testimonials = [
  {
    quote:
      "A Strategos transformou completamente nossa abordagem de marketing. Os resultados superaram todas as expectativas.",
    author: "Maria Helena",
    role: "CEO, Construtora Horizonte",
    image: mariaImg,
  },
  {
    quote:
      "Profissionalismo e visão estratégica que fazem toda a diferença no mercado imobiliário de alto padrão.",
    author: "Roberto Mendes",
    role: "Diretor, Imobiliária Premium",
    image: robertoImg,
  },
  {
    quote:
      "Uma parceria que gerou crescimento real e sustentável. Recomendo sem hesitação.",
    author: "Ana Clara",
    role: "Fundadora, AC Incorporações",
    image: anaImg,
  },
]

const Testimonials = () => {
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
    <section id="testimonials" className="bg-card py-32">
      <div ref={ref} className="container mx-auto px-6">
        <div className="mx-auto max-w-5xl">
          <div className="reveal mb-12 flex items-center gap-4 opacity-0">
            <div className="h-px w-12 bg-primary" />
            <span className="font-body text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Depoimentos
            </span>
          </div>

          <h2
            className="reveal mb-20 font-heading text-3xl leading-tight text-foreground opacity-0 md:text-5xl"
            style={{ animationDelay: "0.2s" }}
          >
            O que nossos clientes
            <br />
            <span className="text-primary italic">dizem.</span>
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="reveal group rounded-2xl border border-border bg-background p-8 opacity-0 transition-all duration-500 hover:border-primary/30 hover:shadow-lg"
                style={{ animationDelay: `${0.3 + i * 0.15}s` }}
              >
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="h-12 w-12 rounded-full border border-border object-cover"
                  />

                  <div>
                    <p className="font-heading text-sm text-foreground">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                <p className="mt-6 font-body text-sm leading-relaxed text-muted-foreground italic">
                  “{testimonial.quote}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
