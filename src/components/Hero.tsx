import { Button } from "@/components/ui/button";
import { Phone, Store } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-motorcycle-shop.jpg";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 px-4 sm:px-6 lg:px-8">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Armazem Shop Motos - Loja de motos e equipamentos"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground mb-4 sm:mb-6 leading-tight">
            Armazem Shop Motos
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl text-primary-foreground/95 mb-6 sm:mb-8 font-light">
            Sua melhor opção no mundo duas rodas! Equipamentos, motopeças, oficina e muito mais.
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-8 sm:mb-10 leading-relaxed">
            O ponto de referência para quem vive, trabalha ou sonha em estar sobre duas rodas. 
            Localizado em Guanambi - Bahia, oferecemos experiência completa com qualidade, 
            segurança e atendimento especializado.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button
              size="lg"
              asChild
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-gold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
            >
              <a href="https://wa.me/5577992040179" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Fale no WhatsApp
              </a>
            </Button>
            <Button
              size="lg"
              asChild
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
            >
              <Link to="/vitrine">
                <Store className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                Ver Nossa Vitrine
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                const element = document.getElementById("products");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-primary-foreground/10 border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground/20 hover:border-primary-foreground text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
            >
              Conheça nossos produtos
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
