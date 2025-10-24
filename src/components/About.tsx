import { Shield, Heart, Award } from "lucide-react";
import aboutImage from "@/assets/about-shop.jpg";

const About = () => {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 sm:mb-6">
            Quem somos
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-secondary mx-auto mb-8 sm:mb-12"></div>

          <div className="prose prose-base sm:prose-lg max-w-none mb-8 sm:mb-12">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 sm:mb-6">
              O Armazém Shop Motos nasceu para ser mais que uma loja: somos o ponto de referência 
              para quem vive, trabalha ou sonha em estar sobre duas rodas. Localizados em Guanambi – Bahia, 
              oferecemos uma experiência completa para o motociclista.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 sm:mb-6">
              Aqui, você encontra tudo o que precisa em um só lugar: equipamentos de proteção, 
              acessórios para moto, motopeças, oficina mecânica, lava jato especializado e compra 
              e venda de motos novas e seminovas.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Trabalhamos com as principais marcas do mercado e atendemos desde o motociclista 
              iniciante até o apaixonado por performance e estilo. Nosso posicionamento é claro: 
              somos o lugar onde a paixão por motos encontra confiança, qualidade e segurança.
            </p>
          </div>

          {/* Store Image */}
          <div className="mb-12 sm:mb-16 rounded-lg sm:rounded-xl overflow-hidden shadow-2xl">
            <img 
              src={aboutImage} 
              alt="Interior da loja Armazem Shop Motos com equipamentos e acessórios para motociclistas"
              className="w-full h-[250px] sm:h-[350px] md:h-[400px] object-cover"
            />
          </div>

          {/* Mission, Vision, Values */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
            <div className="text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Shield className="h-7 w-7 sm:h-8 sm:w-8 text-secondary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Missão</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Entregar ao motociclista tudo o que ele precisa para rodar com segurança, 
                estilo e tranquilidade.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Award className="h-7 w-7 sm:h-8 sm:w-8 text-secondary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Visão</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Ser a maior referência em soluções para motociclistas em Guanambi e região, 
                expandindo nossa presença física e digital.
              </p>
            </div>

            <div className="text-center sm:col-span-2 md:col-span-1">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Heart className="h-7 w-7 sm:h-8 sm:w-8 text-secondary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Valores</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Paixão por duas rodas, confiança, transparência, segurança, qualidade 
                e atendimento humano.
              </p>
            </div>
          </div>

          {/* History */}
          <div className="bg-muted rounded-lg sm:rounded-xl p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Nossa história</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
              No dia 2 de novembro de 2017, em Guanambi – Bahia, abrimos as portas com um propósito 
              claro — criar um lugar onde o motociclista encontrasse tudo o que precisa em um só espaço, 
              com confiança, qualidade e atendimento humano.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
              Fundada por Joice Benigna, junto com os filhos Jamille e Douglas, a Armazém Shop Motos 
              nasceu não como um negócio qualquer, mas como o sonho de transformar amor por motos em 
              uma marca que cuida de quem vive esse estilo de vida.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Hoje, somos reconhecidos não apenas como uma loja, mas como um ponto de apoio para quem 
              depende da moto no dia a dia, para quem vive aventuras na estrada, ou simplesmente valoriza 
              a liberdade sobre duas rodas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
