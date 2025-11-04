import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleNavigation = (id: string) => {
    setIsMobileMenuOpen(false);
    
    if (id === "hero") {
      navigate("/");
      return;
    }
    
    if (!isHomePage) {
      navigate("/", { state: { scrollTo: id } });
    } else {
      scrollToSection(id);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  useEffect(() => {
    if (location.state?.scrollTo && isHomePage) {
      setTimeout(() => {
        scrollToSection(location.state.scrollTo);
      }, 100);
    }
  }, [location, isHomePage]);
  const menuItems = [{
    label: "Início",
    id: "hero"
  }, {
    label: "Sobre",
    id: "about"
  }, {
    label: "Produtos",
    id: "products"
  }, {
    label: "Serviços",
    id: "services"
  }, {
    label: "Vitrine",
    id: "vitrine",
    isLink: true
  }, {
    label: "Contato",
    id: "contact"
  }];
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-background"}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logo} alt="Armazem Shop Motos" className="h-20 md:h-14" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map(item => 
              item.isLink ? (
                <Link key={item.id} to="/vitrine" className="text-foreground hover:text-secondary transition-colors font-medium">
                  {item.label}
                </Link>
              ) : (
                <button key={item.id} onClick={() => handleNavigation(item.id)} className="text-foreground hover:text-secondary transition-colors font-medium">
                  {item.label}
                </button>
              )
            )}
            <Button variant="default" onClick={() => handleNavigation("contact")} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Fale conosco
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && <nav className="md:hidden py-4 border-t border-border">
            {menuItems.map(item => 
              item.isLink ? (
                <Link key={item.id} to="/vitrine" className="block w-full text-left py-3 text-foreground hover:text-secondary transition-colors font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                  {item.label}
                </Link>
              ) : (
                <button key={item.id} onClick={() => handleNavigation(item.id)} className="block w-full text-left py-3 text-foreground hover:text-secondary transition-colors font-medium">
                  {item.label}
                </button>
              )
            )}
            <Button variant="default" onClick={() => handleNavigation("contact")} className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground">
              Fale conosco
            </Button>
          </nav>}
      </div>
    </header>;
};
export default Header;