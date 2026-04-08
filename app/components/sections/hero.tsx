import { useEffect, useRef } from "react"
import logo from "../../assets/logoMarca.png"
import { Button } from "../ui/button"

const Hero = () => {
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

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-primary"
    >
      {/* Subtle decorative elements */}
      <div className="absolute top-20 right-20 h-72 w-72 rounded-full border border-primary-foreground/5" />
      <div className="absolute bottom-20 left-20 h-48 w-48 rounded-full border border-primary-foreground/5" />
      <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full border border-gold/5" />
      <div className="absolute top-1/2 left-10 h-32 w-px bg-primary-foreground/5" />

      <div
        ref={ref}
        className="relative z-10 container mx-auto px-6 text-center"
      >
        <div className="reveal mb-10 flex justify-center opacity-0">
          <img
            src={logo}
            alt="Billion"
            className="xs:h-15 w-auto opacity-90 md:h-40"
          />
        </div>
        <div
          className="reveal mx-auto mb-8 h-px w-20 bg-gold opacity-0"
          style={{ animationDelay: "0.3s" }}
        />
        <p
          className="reveal mx-auto mb-3 max-w-2xl font-body text-lg tracking-wide text-primary-foreground/80 opacity-0 md:text-xl"
          style={{ animationDelay: "0.45s" }}
        >
          Inteligência estratégica de marketing
        </p>
        <p
          className="reveal mx-auto mb-14 max-w-xl font-body text-base text-gold italic opacity-0 md:text-lg"
          style={{ animationDelay: "0.6s" }}
        >
          Feita para sucessores no mercado imobiliário.
        </p>
        <div className="reveal opacity-0" style={{ animationDelay: "0.75s" }}>
          <Button
            variant="outline"
            size="lg"
            onClick={scrollToContact}
            className="rounded-2xl border-gold/40 bg-transparent px-12 py-6 font-body text-xs tracking-[0.25em] text-primary-foreground uppercase transition-all duration-500 hover:border-gold/60 hover:bg-gold/10"
          >
            Vamos Fazer História
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Hero
