import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Calendar,
  Clock,
  Heart,
  Shield,
  Stethoscope,
  Users,
  CheckCircle,
  Star,
  ArrowRight,
  MapPin,
  Phone,
} from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Consultas de Clínico Geral",
    description: "Atendimento completo para todas as idades com profissionais experientes.",
  },
  {
    icon: Heart,
    title: "Check-up Completo",
    description: "Avaliação preventiva da sua saúde com exames abrangentes.",
  },
  {
    icon: Shield,
    title: "Exames Preventivos",
    description: "Diagnóstico precoce para garantir sua qualidade de vida.",
  },
  {
    icon: Clock,
    title: "Atendimento Rápido",
    description: "Consultas pontuais e sem longas esperas para sua comodidade.",
  },
];

const benefits = [
  "Profissionais altamente qualificados",
  "Equipamentos modernos",
  "Ambiente acolhedor",
  "Atendimento humanizado",
  "Localização privilegiada",
  "Estacionamento gratuito",
];

const testimonials = [
  {
    name: "Maria Silva",
    text: "Excelente atendimento! Os médicos são muito atenciosos e o ambiente é super acolhedor.",
    rating: 5,
  },
  {
    name: "João Santos",
    text: "Fui muito bem atendido. Recomendo a todos que buscam qualidade e profissionalismo.",
    rating: 5,
  },
  {
    name: "Ana Oliveira",
    text: "A melhor clínica da região! Agendamento fácil e consultas sem demora.",
    rating: 5,
  },
];

const Index = () => {
  return (
    <Layout>
      
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-10" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Heart className="h-4 w-4" />
                Cuidando da sua saúde com carinho
              </div>
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Sua saúde merece{" "}
                <span className="text-gradient">atenção especial</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-lg">
                Oferecemos atendimento médico de qualidade com profissionais 
                experientes e equipamentos modernos. Agende sua consulta online 
                e cuide da sua saúde com quem entende.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="gap-2 gradient-primary border-0 text-lg">
                  <Link to="/agendamento">
                    <Calendar className="h-5 w-5" />
                    Agendar Consulta
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="gap-2 text-lg">
                  <Link to="/servicos">
                    Nossos Serviços
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <p className="font-display text-3xl font-bold text-primary">10+</p>
                  <p className="text-sm text-muted-foreground">Anos de experiência</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <p className="font-display text-3xl font-bold text-primary">5000+</p>
                  <p className="text-sm text-muted-foreground">Pacientes atendidos</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <p className="font-display text-3xl font-bold text-primary">98%</p>
                  <p className="text-sm text-muted-foreground">Satisfação</p>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 gradient-primary opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-primary-foreground space-y-4">
                    <div className="w-24 h-24 mx-auto rounded-full bg-primary-foreground/20 flex items-center justify-center">
                      <Stethoscope className="h-12 w-12" />
                    </div>
                    <p className="font-display text-2xl font-semibold">Clínica Saúde</p>
                    <p className="text-primary-foreground/80">Cuidando de você</p>
                  </div>
                </div>
              </div>
              
             
              <Card className="absolute -bottom-6 -left-6 shadow-xl animate-float">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full gradient-secondary flex items-center justify-center">
                    <Users className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold">+200</p>
                    <p className="text-sm text-muted-foreground">Consultas este mês</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Nossos <span className="text-gradient">Serviços</span>
            </h2>
            <p className="text-muted-foreground">
              Oferecemos uma gama completa de serviços médicos para cuidar 
              da sua saúde de forma integral.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="group hover:shadow-hover transition-all duration-300 hover:-translate-y-2 border-0 shadow-card"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <service.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-lg">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline" className="gap-2">
              <Link to="/servicos">
                Ver todos os serviços
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Por que escolher a{" "}
                <span className="text-gradient">Clínica Saúde</span>?
              </h2>
              <p className="text-muted-foreground text-lg">
                Nossa missão é proporcionar um atendimento médico de excelência, 
                com foco na prevenção e no cuidado integral do paciente.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button asChild size="lg" className="gap-2 gradient-primary border-0">
                <Link to="/sobre">
                  Conheça nossa história
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl gradient-secondary opacity-10 absolute inset-0" />
              <div className="relative p-8">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="shadow-card">
                    <CardContent className="p-6 text-center">
                      <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                      <p className="font-display font-bold text-2xl">8h - 18h</p>
                      <p className="text-muted-foreground text-sm">Horário de funcionamento</p>
                    </CardContent>
                  </Card>
                  <Card className="shadow-card mt-8">
                    <CardContent className="p-6 text-center">
                      <Phone className="h-10 w-10 text-primary mx-auto mb-3" />
                      <p className="font-display font-bold text-lg">(55) 79 998826-0197</p>
                      <p className="text-muted-foreground text-sm">Ligue agora</p>
                    </CardContent>
                  </Card>
                  <Card className="shadow-card">
                    <CardContent className="p-6 text-center">
                      <MapPin className="h-10 w-10 text-primary mx-auto mb-3" />
                      <p className="font-display font-bold">Caju Hub</p>
                      <p className="text-muted-foreground text-sm">Aracaju - SE</p>
                    </CardContent>
                  </Card>
                  <Card className="shadow-card mt-8">
                    <CardContent className="p-6 text-center">
                      <Star className="h-10 w-10 text-primary mx-auto mb-3" />
                      <p className="font-display font-bold text-2xl">4.9</p>
                      <p className="text-muted-foreground text-sm">Avaliação média</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              O que nossos <span className="text-gradient">pacientes</span> dizem
            </h2>
            <p className="text-muted-foreground">
              A satisfação dos nossos pacientes é nossa maior recompensa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card border-0">
                <CardContent className="p-6 space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <p className="font-semibold">{testimonial.name}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <Card className="gradient-hero border-0 overflow-hidden">
            <CardContent className="p-8 md:p-12 lg:p-16 text-center text-primary-foreground relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
              
              <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                <h2 className="font-display text-3xl md:text-4xl font-bold">
                  Pronto para cuidar da sua saúde?
                </h2>
                <p className="text-primary-foreground/90 text-lg">
                  Agende sua consulta agora mesmo e receba o melhor atendimento 
                  da região. É rápido, fácil e sem burocracia.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2 text-lg"
                >
                  <Link to="/agendamento">
                    <Calendar className="h-5 w-5" />
                    Agendar Minha Consulta
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
