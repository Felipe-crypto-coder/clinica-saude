import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Heart,
  Target,
  Eye,
  Award,
  Users,
  Clock,
  Shield,
  Sparkles,
  ArrowRight,
  Calendar,
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Humanização",
    description: "Tratamos cada paciente com carinho, respeito e atenção individualizada.",
  },
  {
    icon: Shield,
    title: "Ética",
    description: "Atuamos com transparência, honestidade e comprometimento profissional.",
  },
  {
    icon: Award,
    title: "Excelência",
    description: "Buscamos constantemente a melhoria dos nossos serviços e atendimento.",
  },
  {
    icon: Users,
    title: "Acolhimento",
    description: "Criamos um ambiente seguro e confortável para todos os pacientes.",
  },
];

const differentials = [
  "Equipe médica altamente qualificada e atualizada",
  "Equipamentos de última geração",
  "Ambiente moderno, limpo e acolhedor",
  "Agendamento online prático e rápido",
  "Atendimento pontual e sem longas esperas",
  "Localização central com fácil acesso",
  "Estacionamento gratuito para pacientes",
  "Atendimento humanizado e personalizado",
];

const Sobre = () => {
  return (
    <Layout>
     
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute top-20 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Heart className="h-4 w-4" />
              Nossa História
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              Conheça a <span className="text-gradient">Clínica Saúde</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Há mais de 10 anos cuidando da saúde e bem-estar dos nossos pacientes
              com dedicação, profissionalismo e muito carinho.
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-3xl font-bold">
                Nossa <span className="text-gradient">História</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  A Clínica Saúde nasceu do sonho de oferecer um atendimento médico 
                  diferenciado, onde cada paciente é tratado com a atenção e o cuidado 
                  que merece.
                </p>
                <p>
                  Fundada em 2014 por um grupo de médicos apaixonados pela medicina 
                  preventiva, nossa clínica cresceu e se consolidou como referência 
                  em atendimento de clínico geral na região.
                </p>
                <p>
                  Hoje, contamos com uma estrutura moderna, equipamentos de ponta e 
                  uma equipe dedicada a proporcionar a melhor experiência em saúde 
                  para nossos pacientes.
                </p>
              </div>
            </div>

            <div className="relative">
              <Card className="shadow-2xl border-0 overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video gradient-primary flex items-center justify-center">
                    <div className="text-center text-primary-foreground space-y-4 p-8">
                      <Sparkles className="h-16 w-16 mx-auto opacity-80" />
                      <p className="font-display text-2xl font-semibold">
                        +10 anos de dedicação à saúde
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-card border-0 hover:shadow-hover transition-all duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl gradient-primary flex items-center justify-center">
                  <Target className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold">Missão</h3>
                <p className="text-muted-foreground">
                  Promover saúde e bem-estar através de um atendimento médico 
                  humanizado, acessível e de qualidade, contribuindo para uma 
                  vida mais saudável de todos os nossos pacientes.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card border-0 hover:shadow-hover transition-all duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl gradient-secondary flex items-center justify-center">
                  <Eye className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold">Visão</h3>
                <p className="text-muted-foreground">
                  Ser reconhecida como a clínica médica mais confiável e 
                  acolhedora da região, referência em atendimento preventivo 
                  e cuidado integral ao paciente.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card border-0 hover:shadow-hover transition-all duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-accent flex items-center justify-center">
                  <Heart className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold">Valores</h3>
                <p className="text-muted-foreground">
                  Ética, transparência, humanização, excelência no atendimento, 
                  respeito ao paciente e compromisso com a qualidade são os 
                  pilares que nos guiam.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Nossos <span className="text-gradient">Valores</span>
            </h2>
            <p className="text-muted-foreground">
              Os princípios que norteiam nosso trabalho diário
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="group hover:shadow-hover transition-all duration-300 hover:-translate-y-2 border-0 shadow-card"
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <value.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-lg">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

     
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Nossos <span className="text-gradient">Diferenciais</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                O que nos torna a escolha certa para cuidar da sua saúde
              </p>
              
              <div className="grid gap-3">
                {differentials.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-card shadow-sm"
                  >
                    <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground text-xs font-bold">✓</span>
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="shadow-card">
                <CardContent className="p-6 text-center">
                  <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-display font-bold text-3xl">10+</p>
                  <p className="text-muted-foreground text-sm">Anos de experiência</p>
                </CardContent>
              </Card>
              <Card className="shadow-card mt-8">
                <CardContent className="p-6 text-center">
                  <Users className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-display font-bold text-3xl">5000+</p>
                  <p className="text-muted-foreground text-sm">Pacientes satisfeitos</p>
                </CardContent>
              </Card>
              <Card className="shadow-card">
                <CardContent className="p-6 text-center">
                  <Award className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-display font-bold text-3xl">98%</p>
                  <p className="text-muted-foreground text-sm">Taxa de satisfação</p>
                </CardContent>
              </Card>
              <Card className="shadow-card mt-8">
                <CardContent className="p-6 text-center">
                  <Heart className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-display font-bold text-3xl">24h</p>
                  <p className="text-muted-foreground text-sm">Suporte ao paciente</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

     
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <Card className="gradient-hero border-0">
            <CardContent className="p-8 md:p-12 text-center text-primary-foreground">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="font-display text-3xl font-bold">
                  Venha nos conhecer pessoalmente!
                </h2>
                <p className="text-primary-foreground/90">
                  Agende uma visita ou sua primeira consulta e descubra 
                  por que somos a clínica preferida de milhares de pacientes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2"
                  >
                    <Link to="/agendamento">
                      <Calendar className="h-5 w-5" />
                      Agendar Consulta
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 gap-2"
                  >
                    <Link to="/contato">
                      Fale Conosco
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Sobre;
