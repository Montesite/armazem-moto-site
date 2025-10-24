import { Settings, Droplets, ShoppingCart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import workshopImage from "@/assets/service-workshop.jpg";
import carwashImage from "@/assets/service-carwash.jpg";
import salesImage from "@/assets/service-sales.jpg";

const Services = () => {
  const services = [
    {
      icon: Settings,
      title: "Oficina e serviços especializados",
      description:
        "Contamos com serviços completos de manutenção, revisão geral, reformas, garantindo que cada veículo esteja sempre em perfeitas condições.",
      image: workshopImage,
      imageAlt: "Serviço de oficina mecânica especializada para motos",
    },
    {
      icon: Droplets,
      title: "Lava jato especializado",
      description:
        "Serviço de lava jato exclusivo para motos, com produtos específicos e profissionais qualificados para cuidar da sua moto com todo carinho.",
      image: carwashImage,
      imageAlt: "Serviço de lava jato especializado para motocicletas",
    },
    {
      icon: ShoppingCart,
      title: "Compra, venda e troca de motos",
      description:
        "Trabalhamos com motos novas e seminovas, facilitando a vida do motociclista que deseja trocar, vender ou adquirir sua moto com segurança e confiança.",
      image: salesImage,
      imageAlt: "Showroom com motos novas e seminovas à venda",
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Serviços</h2>
          <div className="w-20 sm:w-24 h-1 bg-secondary mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-lg text-muted-foreground px-4">
            Além da venda de produtos, oferecemos serviços completos para garantir que sua moto 
            esteja sempre em perfeito estado e pronta para a estrada.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-gold overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.imageAlt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 sm:p-8">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                  <service.icon className="h-7 w-7 sm:h-8 sm:w-8 text-secondary" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{service.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
