import logo from "../../assets/logoMarca.png"
import { FaInstagram } from "react-icons/fa"

const INSTAGRAL_URL = "https://www.instagram.com/billion.mkt/"
const Footer = () => (
  <footer className="border-t border-primary-foreground/10 bg-primary py-12">
    <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-6 md:flex-row">
      <div className="flex h-auto items-center gap-3">
        <img src={logo} alt="Billion" className="h-6 w-auto" />
        <a
          href={INSTAGRAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="h-6 text-primary-foreground transition-colors duration-300 hover:text-primary-foreground/80"
        >
          <FaInstagram className="h-6 w-6" />
        </a>
      </div>
      <p className="font-body text-xs tracking-wider text-primary-foreground">
        © {new Date().getFullYear()} Billion. Todos os direitos reservados.
      </p>
    </div>
  </footer>
)

export default Footer
