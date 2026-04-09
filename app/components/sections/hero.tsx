import { useEffect, useRef, useState, useCallback } from "react"
import logo from "../../assets/logomarca.png"
import carousel1 from "../../assets/carousel-1.jpg"
import carousel2 from "../../assets/carousel-2.jpg"
import carousel3 from "../../assets/carousel-3.jpg"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { Button } from "../ui/button"

// ✅ Toggle between classic hero (false) and carousel hero (true)
const USE_CAROUSEL_HERO = true

const slides = [
  { src: carousel1, alt: "Luxury interior" },
  { src: carousel2, alt: "Premium real estate" },
  { src: carousel3, alt: "Old money lifestyle" },
]

const HeroOverlay = () => {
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
    <div ref={ref} className="relative z-10 container mx-auto px-6 text-center">
      <div className="reveal mb-10 flex justify-center opacity-0">
        <img
          src={logo}
          alt="Billion"
          className="h-20 w-auto opacity-90 md:h-28"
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
  )
}

const CarouselHero = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ])
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      {/* Carousel background */}
      <div ref={emblaRef} className="absolute inset-0">
        <div className="flex h-full">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="relative h-full min-w-0 shrink-0 grow-0 basis-full"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="h-full w-full object-cover"
                width={1920}
                height={1080}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-1 bg-primary-700/80" />

      {/* Content */}
      <div className="relative z-2 flex min-h-screen items-center justify-center">
        <HeroOverlay />
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 z-3 flex -translate-x-1/2 gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`h-2 w-2 rounded-full transition-all duration-500 ${
              i === selectedIndex ? "w-6 bg-gold" : "bg-primary-foreground/30"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

const ClassicHero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-primary"
    >
      <div className="absolute top-20 right-20 h-72 w-72 rounded-full border border-primary-foreground/5" />
      <div className="absolute bottom-20 left-20 h-48 w-48 rounded-full border border-primary-foreground/5" />
      <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full border border-gold/5" />
      <div className="absolute top-1/2 left-10 h-32 w-px bg-primary-foreground/5" />
      <HeroOverlay />
    </section>
  )
}

const HeroSection = () => {
  return USE_CAROUSEL_HERO ? <CarouselHero /> : <ClassicHero />
}

export default HeroSection
