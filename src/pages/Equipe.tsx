import { Layout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Award,
  Calendar,
  Users,
  Heart,
  Stethoscope,
} from "lucide-react";

const doctors = [
  {
    name: "Dr. Carlos Eduardo Silva",
    specialty: "Clínico Geral",
    crm: "CRM/SP 123456",
    experience: "15 anos de experiência",
    education: [
      "Medicina pela USP",
      "Residência em Clínica Médica - Hospital das Clínicas",
      "Especialização em Medicina Preventiva",
    ],
    areas: [
      "Consultas de rotina",
      "Check-up executivo",
      "Acompanhamento de doenças crônicas",
      "Orientação nutricional",
    ],
    schedule: "Segunda a Sexta: 8h às 17h",
  },
  {
    name: "Dra. Ana Paula Santos",
    specialty: "Clínico Geral",
    crm: "CRM/SP 654321",
    experience: "12 anos de experiência",
    education: [
      "Medicina pela UNICAMP",
      "Residência em Clínica Médica - Hospital Albert Einstein",
      "MBA em Gestão de Saúde",
    ],
    areas: [
      "Medicina preventiva",
      "Saúde da mulher",
      "Geriatria",
      "Qualidade de vida",
    ],
    schedule: "Segunda a Sexta: 9h às 18h",
  },
  {
    name: "Dr. Roberto Mendes",
    specialty: "Clínico Geral",
    crm: "CRM/SP 789012",
    experience: "20 anos de experiência",
    education: [
      "Medicina pela UNIFESP",
      "Residência em Medicina Interna",
      "Pós-graduação em Cardiologia Preventiva",
    ],
    areas: [
      "Cardiologia preventiva",
      "Check-up completo",
      "Doenças metabólicas",
      "Medicina do trabalho",
    ],
    schedule: "Segunda, Quarta e Sexta: 8h às 16h",
  },
];

const Equipe = () => {
  return (
    <Layout>
     
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute top-20 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Users className="h-4 w-4" />
              Equipe Médica
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              Conheça nossos <span className="text-gradient">Profissionais</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Nossa equipe é formada por médicos experientes e dedicados, 
              comprometidos com a excelência no atendimento.
            </p>
          </div>
        </div>
      </section>

     
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-8">
            {doctors.map((doctor, index) => (
              <Card
                key={doctor.name}
                className="overflow-hidden shadow-card border-0 hover:shadow-hover transition-all duration-300"
              >
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-3 gap-0">
                    {/* Doctor Photo/Avatar */}
                    <div className="lg:col-span-1">
                      <div className="h-full min-h-[300px] gradient-primary flex items-center justify-center p-8">
                        <div className="text-center text-primary-foreground space-y-4">
                          <div className="w-32 h-32 mx-auto rounded-full bg-primary-foreground/20 flex items-center justify-center">
                            <Stethoscope className="h-16 w-16" />
                          </div>
                          <div>
                            <p className="font-display text-xl font-bold">{doctor.name}</p>
                            <p className="text-primary-foreground/80">{doctor.specialty}</p>
                            <p className="text-primary-foreground/60 text-sm">{doctor.crm}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    
                    <div className="lg:col-span-2 p-8 space-y-6">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                          <Award className="h-4 w-4" />
                          {doctor.experience}
                        </span>
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm">
                          <Calendar className="h-4 w-4" />
                          {doctor.schedule}
                        </span>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Education */}
                        <div className="space-y-3">
                          <h3 className="font-display font-semibold flex items-center gap-2">
                            <GraduationCap className="h-5 w-5 text-primary" />
                            Formação
                          </h3>
                          <ul className="space-y-2">
                            {doctor.education.map((item, i) => (
                              <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        
                        <div className="space-y-3">
                          <h3 className="font-display font-semibold flex items-center gap-2">
                            <Heart className="h-5 w-5 text-primary" />
                            Áreas de Atuação
                          </h3>
                          <ul className="space-y-2">
                            {doctor.areas.map((item, i) => (
                              <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <Button asChild className="gap-2 gradient-primary border-0">
                        <Link to="/agendamento">
                          <Calendar className="h-4 w-4" />
                          Agendar com {doctor.name.split(" ")[0]}. {doctor.name.split(" ")[1]}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <Card className="gradient-secondary border-0">
            <CardContent className="p-8 md:p-12 text-center text-secondary-foreground">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="font-display text-3xl font-bold">
                  Agende sua consulta com nossos especialistas
                </h2>
                <p className="text-secondary-foreground/90">
                  Escolha o melhor horário e médico para sua consulta. 
                  Atendimento rápido e confirmação instantânea.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90 gap-2"
                >
                  <Link to="/agendamento">
                    <Calendar className="h-5 w-5" />
                    Agendar Agora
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

export default Equipe;
