import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8 sm:py-10 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* About */}
          <div>
            <img src={logo} alt="Armazem Shop Motos" className="h-16 sm:h-20 mb-3 sm:mb-4" />
            <p className="text-primary-foreground/80 text-xs sm:text-sm leading-relaxed">
              Sua melhor opção no mundo duas rodas! Equipamentos, motopeças, oficina e muito mais.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Contato</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start gap-2 text-xs sm:text-sm">
                <Phone className="h-4 w-4 mt-0.5 sm:mt-1 flex-shrink-0 text-secondary" />
                <a 
                  href="https://wa.me/5577992040179" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors break-words"
                >
                  (77) 99204-0179
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs sm:text-sm">
                <Mail className="h-4 w-4 mt-0.5 sm:mt-1 flex-shrink-0 text-secondary" />
                <a 
                  href="mailto:armazemshopmotosba@gmail.com"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors break-words"
                >
                  armazemshopmotosba@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-xs sm:text-sm">
                <MapPin className="h-4 w-4 mt-0.5 sm:mt-1 flex-shrink-0 text-secondary" />
                <span className="text-primary-foreground/80">
                  AV. Prefeito José Neves Teixeira N657<br />
                  Santo Antônio, Guanambi - BA
                </span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Horário</h3>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 sm:mt-1 flex-shrink-0 text-secondary" />
                <div className="text-primary-foreground/80">
                  <p>Segunda a Sexta: 7:40 - 18:00</p>
                  <p>Sábado: 8:00 - 12:00</p>
                  <p>Domingo: Fechado</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Redes sociais</h3>
            <div className="flex gap-3 sm:gap-4">
              <a
                href="https://www.instagram.com/armazemshopmotosoficial?igsh=d3djZmtrYmVoaXhq"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-secondary/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a
                href="https://www.facebook.com/share/17KE2PjDjT/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 bg-secondary/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 pt-6 sm:pt-8 text-center">
          <p className="text-xs sm:text-sm text-primary-foreground/60 px-4">
            © {new Date().getFullYear()} Armazem Shop Motos. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
