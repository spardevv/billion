import Header from "~/components/header"
import About from "~/components/sections/about"
import Contact from "~/components/sections/contact"
import Footer from "~/components/sections/footer"
import Hero from "~/components/sections/hero"
import Services from "~/components/sections/services"
import Testimonials from "~/components/sections/testimonials"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
