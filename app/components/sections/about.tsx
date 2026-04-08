import { useEffect, useRef } from "react"

const About = () => {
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
    <section id="about" className="bg-background py-32">
      <div ref={ref} className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl">
          <div className="reveal mb-12 flex items-center gap-4 opacity-0">
            <div className="h-px w-12 bg-primary" />
            <span className="font-body text-xs tracking-[0.3em] text-muted-foreground uppercase">
              Sobre nós
            </span>
          </div>

          <h2
            className="reveal mb-12 font-heading text-3xl leading-tight text-foreground opacity-0 md:text-5xl"
            style={{ animationDelay: "0.2s" }}
          >
            Construímos legados
            <br />
            <span className="text-primary italic">
              que transcendem gerações.
            </span>
          </h2>

          <div className="grid gap-12 md:grid-cols-2">
            <p
              className="reveal font-body text-base leading-relaxed text-muted-foreground opacity-0"
              style={{ animationDelay: "0.4s" }}
            >
              A Billion nasceu da convicção de que o mercado imobiliário precisa
              de uma nova geração de líderes — sucessores que combinam visão
              estratégica com inteligência de marketing contemporânea.
            </p>
            <p
              className="reveal font-body text-base leading-relaxed text-muted-foreground opacity-0"
              style={{ animationDelay: "0.6s" }}
            >
              Nossa abordagem une a tradição e solidez do setor com estratégias
              inovadoras, criando posicionamentos de marca que inspiram
              confiança e impulsionam resultados extraordinários.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
