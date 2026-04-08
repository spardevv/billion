import { useEffect, useRef } from "react"
import { Button } from "../ui/button"
import { FaWhatsapp } from "react-icons/fa"

const WHATSAPP_NUMBER = "5565981117304" // Replace with actual number
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Gostaria de saber mais sobre os serviços da Billion."
)}`

const Contact = () => {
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
    <section id="contact" className="bg-primary py-32">
      <div ref={ref} className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="reveal mb-12 flex items-center justify-center gap-4 opacity-0">
            <div className="h-px w-12 bg-primary-foreground/30" />
            <span className="font-body text-xs tracking-[0.3em] text-primary-foreground/60 uppercase">
              Contato
            </span>
            <div className="h-px w-12 bg-primary-foreground/30" />
          </div>

          <h2
            className="reveal mb-8 font-heading text-3xl leading-tight text-primary-foreground opacity-0 md:text-5xl"
            style={{ animationDelay: "0.2s" }}
          >
            Vamos construir
            <br />
            <span className="text-gold italic">o futuro juntos.</span>
          </h2>

          <p
            className="reveal mx-auto mb-12 max-w-lg font-body text-base leading-relaxed text-primary-foreground/70 opacity-0"
            style={{ animationDelay: "0.4s" }}
          >
            Entre em contato conosco pelo WhatsApp e descubra como podemos
            transformar a presença da sua marca no mercado imobiliário.
          </p>

          <div className="reveal opacity-0" style={{ animationDelay: "0.6s" }}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="lg"
                className="group gap-3 rounded-2xl border-primary-foreground/30 bg-transparent px-10 py-6 font-body text-xs tracking-widest text-primary-foreground uppercase hover:bg-primary-foreground/10"
              >
                <FaWhatsapp className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                Falar no WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
