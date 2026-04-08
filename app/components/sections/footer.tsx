import logo from "../../assets/logoMarca.png"

const Footer = () => (
  <footer className="border-t border-primary-foreground/10 bg-primary py-12">
    <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-6 md:flex-row">
      <div className="flex items-center gap-3">
        <img src={logo} alt="Billion" className="h-4 w-auto" />
      </div>
      <p className="font-body text-xs tracking-wider text-primary-foreground">
        © {new Date().getFullYear()} Billion. Todos os direitos reservados.
      </p>
    </div>
  </footer>
)

export default Footer
