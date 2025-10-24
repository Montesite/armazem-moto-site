import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      content: "AV. Prefeito José Neves Teixeira N657 Santo Antônio, Guanambi - BA",
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "(77) 99204-0179",
      link: "https://wa.me/5577992040179",
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "armazemshopmotosba@gmail.com",
      link: "mailto:armazemshopmotosba@gmail.com",
    },
    {
      icon: Clock,
      title: "Horário de funcionamento",
      content: "Seg-Sex: 7:40 - 18:00 | Sáb: 8:00 - 12:00 | Dom: Fechado",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Contato</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            Entre em contato conosco e venha conhecer nossa loja. Estamos prontos para atender você!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {contactInfo.map((info, index) => (
            <Card key={index} className="border-2">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <info.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold mb-2">{info.title}</h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-muted-foreground hover:text-secondary transition-colors"
                        target={info.link.startsWith("http") ? "_blank" : undefined}
                        rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-muted-foreground">{info.content}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              size="lg"
              asChild
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-gold"
            >
              <a href="https://wa.me/5577992040179" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                Fale no WhatsApp
              </a>
            </Button>
          </div>

          <div className="flex gap-6 justify-center">
            <a
              href="https://www.instagram.com/armazemshopmotosoficial?igsh=d3djZmtrYmVoaXhq"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-primary/10 hover:bg-secondary/10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6 text-primary hover:text-secondary transition-colors" />
            </a>
            <a
              href="https://www.facebook.com/share/17KE2PjDjT/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-primary/10 hover:bg-secondary/10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6 text-primary hover:text-secondary transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
