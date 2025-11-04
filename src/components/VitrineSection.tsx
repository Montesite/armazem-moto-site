import { Button } from "@/components/ui/button";
import { Store, ShoppingBag, Package } from "lucide-react";
import { Link } from "react-router-dom";

const VitrineSection = () => {
  return (
    <section id="vitrine-section" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="mb-6 flex justify-center">
            <div className="bg-primary/10 p-6 rounded-full">
              <Store className="h-12 w-12 sm:h-16 sm:w-16 text-primary" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            Explore Nossa Vitrine Online
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-10 leading-relaxed">
            Navegue por nosso catálogo completo de produtos disponíveis. Descubra motos, 
            equipamentos de segurança, peças, acessórios e muito mais, tudo em um só lugar!
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div className="flex flex-col items-center p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
              <ShoppingBag className="h-10 w-10 text-secondary mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Catálogo Completo</h3>
              <p className="text-sm text-muted-foreground">Veja todos os produtos disponíveis</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
              <Package className="h-10 w-10 text-secondary mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Sempre Atualizado</h3>
              <p className="text-sm text-muted-foreground">Novidades e promoções em tempo real</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors">
              <Store className="h-10 w-10 text-secondary mb-3" />
              <h3 className="font-semibold text-foreground mb-2">Fácil Navegação</h3>
              <p className="text-sm text-muted-foreground">Encontre o que precisa rapidamente</p>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            size="lg"
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg text-base sm:text-lg px-8 sm:px-12 py-6 sm:py-7"
          >
            <Link to="/vitrine">
              <Store className="mr-2 h-5 w-5" />
              Visitar Nossa Vitrine
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VitrineSection;
