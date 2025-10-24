import { Shield, Sparkles, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import safetyEquipment from "@/assets/product-safety-equipment.jpg";
import accessories from "@/assets/product-accessories.jpg";
import parts from "@/assets/product-parts.jpg";

const Products = () => {
  const products = [
    {
      icon: Shield,
      title: "Equipamentos de proteção",
      description:
        "Capacetes, jaquetas, luvas, coletes e acessórios que garantem segurança, conforto e estilo. Trabalhamos com marcas renomadas, sempre prezando pela qualidade e durabilidade.",
      image: safetyEquipment,
      imageAlt: "Equipamentos de proteção para motociclistas - capacetes, jaquetas e luvas",
    },
    {
      icon: Sparkles,
      title: "Acessórios para motos",
      description:
        "Peças de personalização, acessórios de performance, itens de conforto e utilidade, que permitem que cada moto seja única e equipada de acordo com o gosto e necessidade do piloto.",
      image: accessories,
      imageAlt: "Acessórios e peças de personalização para motos",
    },
    {
      icon: Wrench,
      title: "Motopeças",
      description:
        "Ampla variedade de peças para todos os modelos e marcas de motos, garantindo soluções rápidas e confiáveis para manutenção, revisão ou reforma.",
      image: parts,
      imageAlt: "Motopeças e componentes para manutenção de motos",
    },
  ];

  return (
    <section id="products" className="py-12 sm:py-16 md:py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Produtos</h2>
          <div className="w-20 sm:w-24 h-1 bg-secondary mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-lg text-muted-foreground px-4">
            No Armazém Shop Motos, oferecemos uma linha completa de produtos pensados para 
            atender todas as necessidades do motociclista, desde quem está começando até quem 
            vive intensamente a paixão pelas duas rodas.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <Card key={index} className="border-2 hover:border-secondary transition-all duration-300 hover:shadow-gold overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.imageAlt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 sm:p-8">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                  <product.icon className="h-7 w-7 sm:h-8 sm:w-8 text-secondary" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">{product.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
