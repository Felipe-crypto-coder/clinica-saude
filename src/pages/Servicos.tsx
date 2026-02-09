import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Stethoscope,
  Heart,
  Activity,
  FileText,
  Pill,
  Shield,
  Calendar,
  ArrowRight,
  CheckCircle,
  Clock,
} from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Consultas de Clínico Geral",
    description:
      "Atendimento completo para diagnóstico, tratamento e acompanhamento de diversas condições de saúde. Ideal para todas as idades.",
    features: [
      "Avaliação clínica completa",
      "Solicitação de exames",
      "Prescrição de medicamentos",
      "Encaminhamento para especialistas",
    ],
    duration: "30-45 min",
    price: "A partir de R$ 200",
  },
  {
    icon: Heart,
    title: "Check-up Completo",
    description:
      "Avaliação abrangente da sua saúde com exames laboratoriais, físicos e avaliação de risco cardiovascular.",
    features: [
      "Hemograma completo",
      "Perfil lipídico",
      "Glicemia",
      "Exames de urina e fezes",
      "Eletrocardiograma",
      "Avaliação nutricional",
    ],
    duration: "2-3 horas",
    price: "A partir de R$ 500",
  },
  {
    icon: Activity,
    title: "Exames Preventivos",
    description:
      "Exames focados na prevenção e detecção precoce de doenças, garantindo sua qualidade de vida.",
    features: [
      "Mamografia",
      "Papanicolau",
      "PSA",
      "Densitometria óssea",
      "Ultrassonografias",
    ],
    duration: "Varia conforme exame",
    price: "Consultar valores",
  },
  {
    icon: Shield,
    title: "Acompanhamento de Doenças Crônicas",
    description:
      "Monitoramento contínuo de condições como diabetes, hipertensão, colesterol alto e outras doenças crônicas.",
    features: [
      "Consultas periódicas",
      "Ajuste de medicação",
      "Orientação de estilo de vida",
      "Monitoramento de exames",
    ],
    duration: "30 min",
    price: "A partir de R$ 180",
  },
  {
    icon: Pill,
    title: "Orientação Nutricional",
    description:
      "Orientações sobre alimentação saudável e planos alimentares personalizados para suas necessidades.",
    features: [
      "Avaliação nutricional",
      "Plano alimentar personalizado",
      "Acompanhamento mensal",
      "Reeducação alimentar",
    ],
    duration: "45-60 min",
    price: "A partir de R$ 250",
  },
  {
    icon: FileText,
    title: "Atestados e Laudos",
    description:
      "Emissão de atestados médicos, laudos para atividades físicas, trabalho e concursos.",
    features: [
      "Atestado médico",
      "Laudo para academia",
      "Laudo para concurso",
      "Relatório médico detalhado",
    ],
    duration: "15-30 min",
    price: "A partir de R$ 100",
  },
];

const Servicos = () => {
  return (
    <Layout>
     
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute bottom-20 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Stethoscope className="h-4 w-4" />
              Nossos Serviços
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              Cuidados completos para sua <span className="text-gradient">Saúde</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Oferecemos uma gama completa de serviços médicos com foco na 
              prevenção e no cuidado integral do paciente.
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-8">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="overflow-hidden shadow-card border-0 hover:shadow-hover transition-all duration-300"
              >
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-4 gap-0">
                    {/* Service Icon */}
                    <div className="lg:col-span-1">
                      <div className="h-full min-h-[200px] gradient-primary flex items-center justify-center p-8">
                        <div className="text-center text-primary-foreground space-y-4">
                          <div className="w-20 h-20 mx-auto rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
                            <service.icon className="h-10 w-10" />
                          </div>
                          <p className="font-display text-lg font-semibold">{service.title}</p>
                        </div>
                      </div>
                    </div>

                   
                    <div className="lg:col-span-3 p-8">
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-4">
                          <p className="text-muted-foreground">{service.description}</p>
                          
                          <div className="space-y-2">
                            <h4 className="font-semibold text-sm text-foreground">O que inclui:</h4>
                            <div className="grid sm:grid-cols-2 gap-2">
                              {service.features.map((feature, i) => (
                                <div key={i} className="flex items-center gap-2">
                                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                                  <span className="text-sm text-muted-foreground">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="h-4 w-4 text-primary" />
                              <span className="text-muted-foreground">Duração: {service.duration}</span>
                            </div>
                            <div className="text-lg font-display font-bold text-primary">
                              {service.price}
                            </div>
                          </div>
                          
                          <Button asChild className="w-full gap-2 gradient-primary border-0">
                            <Link to="/agendamento">
                              <Calendar className="h-4 w-4" />
                              Agendar
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="shadow-card border-0">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-xl gradient-primary flex items-center justify-center">
                  <Calendar className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold">Agendamento Fácil</h3>
                <p className="text-muted-foreground text-sm">
                  Agende sua consulta online de forma rápida e prática, 
                  24 horas por dia.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card border-0">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-xl gradient-secondary flex items-center justify-center">
                  <Shield className="h-7 w-7 text-secondary-foreground" />
                </div>
                <h3 className="font-display font-semibold">Convênios</h3>
                <p className="text-muted-foreground text-sm">
                  Aceitamos os principais convênios médicos. 
                  Consulte a disponibilidade.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card border-0">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-xl bg-accent flex items-center justify-center">
                  <Heart className="h-7 w-7 text-accent-foreground" />
                </div>
                <h3 className="font-display font-semibold">Particular</h3>
                <p className="text-muted-foreground text-sm">
                  Condições especiais para pagamento particular. 
                  Parcelamos em até 12x.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

     
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <Card className="gradient-hero border-0">
            <CardContent className="p-8 md:p-12 text-center text-primary-foreground">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="font-display text-3xl font-bold">
                  Não encontrou o que procura?
                </h2>
                <p className="text-primary-foreground/90">
                  Entre em contato conosco e nossa equipe terá prazer 
                  em ajudá-lo a encontrar o serviço ideal para você.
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

export default Servicos;
