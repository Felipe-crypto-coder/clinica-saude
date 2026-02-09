import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & About */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">+</span>
              </div>
              <span className="font-display font-bold text-xl">
                Clínica <span className="text-primary">Saúde</span>
              </span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Cuidando da sua saúde com excelência e humanização há mais de 10 anos. 
              Nossa equipe está pronta para oferecer o melhor atendimento.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-3">
              {[
                { name: "Início", href: "/" },
                { name: "Sobre Nós", href: "/sobre" },
                { name: "Equipe Médica", href: "/equipe" },
                { name: "Serviços", href: "/servicos" },
                { name: "Agendar Consulta", href: "/agendamento" },
                { name: "Contato", href: "/contato" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Nossos Serviços</h3>
            <ul className="space-y-3">
              {[
                "Consultas de Clínico Geral",
                "Check-up Completo",
                "Exames Preventivos",
                "Atendimento de Urgência",
                "Acompanhamento Médico",
                "Orientação Nutricional",
              ].map((service) => (
                <li key={service}>
                  <span className="text-background/70 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                 Orla atalaia<br />
                  Aracaju - SE, 49000-000
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-background/70 text-sm">(55) 79 98826-0197</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-background/70 text-sm">contato@clinicasaude.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                  Seg - Sex: 8h às 18h<br />
                  Sábado: 8h às 12h
                </span>
              </li>
            </ul>
          </div>
        </div>

        
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} Clínica Saúde. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacidade" className="text-background/50 hover:text-background text-sm transition-colors">
              Política de Privacidade
            </Link>
            <Link to="/termos" className="text-background/50 hover:text-background text-sm transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
