import { useState } from "react";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    content: "Caju Hub - orla atalaia",
    subtitle: "Aracaju - SE, 49200-000",
  },
  {
    icon: Phone,
    title: "Telefone",
    content: "(55) 79 998826-0197",
    subtitle: "(55) 79 998826-0197",
  },
  {
    icon: Mail,
    title: "E-mail",
    content: "contato@clinicasaude.com.br",
    subtitle: "agendamento@clinicasaude.com.br",
  },
  {
    icon: Clock,
    title: "Horário de Funcionamento",
    content: "Segunda a Sexta: 8h às 18h",
    subtitle: "Sábado: 8h às 12h",
  },
];

const Contato = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });

    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em breve.",
    });
  };

  return (
    <Layout>
      
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute top-20 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <MessageCircle className="h-4 w-4" />
              Fale Conosco
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              Entre em <span className="text-gradient">Contato</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Estamos prontos para atender você. Escolha o melhor canal 
              de comunicação ou envie uma mensagem.
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <Card
                key={info.title}
                className="shadow-card border-0 hover:shadow-hover transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6 text-center space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-xl gradient-primary flex items-center justify-center">
                    <info.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold">{info.title}</h3>
                  <div className="text-sm">
                    <p className="text-foreground">{info.content}</p>
                    <p className="text-muted-foreground">{info.subtitle}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-12 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5 text-primary" />
                  Envie uma Mensagem
                </CardTitle>
                <CardDescription>
                  Preencha o formulário abaixo e responderemos o mais breve possível.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome Completo</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Seu nome"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        placeholder="(11) 99999-9999"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Assunto</Label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="Assunto da mensagem"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Escreva sua mensagem aqui..."
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gap-2 gradient-primary border-0"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin">⏳</span>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Enviar Mensagem
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            
            <div className="space-y-6">
             
              <Card className="shadow-xl border-0 overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-video gradient-primary flex items-center justify-center">
                    <div className="text-center text-primary-foreground space-y-4 p-8">
                      <MapPin className="h-16 w-16 mx-auto opacity-80" />
                      <div>
                        <p className="font-display text-xl font-semibold">
                          Orla Atalaia
                        </p>
                        <p className="text-primary-foreground/80">
                          Orla de Atalaia, Aracaju - SE, 49000-000
                        </p>
                      </div>
                      <Button
                        variant="secondary"
                        asChild
                        className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                      >
                        <a
                          href="https://maps.google.com/?q=Av.+Paulista,+1234,+São+Paulo"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Abrir no Google Maps
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

             
              <Card className="shadow-xl border-0 bg-[#25D366]">
                <CardContent className="p-6 text-center text-white space-y-4">
                  <MessageCircle className="h-12 w-12 mx-auto" />
                  <div>
                    <h3 className="font-display text-xl font-bold">
                      Atendimento via WhatsApp
                    </h3>
                    <p className="text-white/80">
                      Resposta rápida para dúvidas e agendamentos
                    </p>
                  </div>
                  <Button
                    asChild
                    className="bg-white text-[#25D366] hover:bg-white/90 gap-2"
                  >
                    <a
                      href={`https://wa.me/5511999999999?text=${encodeURIComponent(
                        "Olá! Gostaria de mais informações."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Iniciar Conversa
                    </a>
                  </Button>
                </CardContent>
              </Card>

              
              <Card className="shadow-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Dica</h4>
                      <p className="text-sm text-muted-foreground">
                        Para agendamentos de consulta, utilize nosso{" "}
                        <a href="/agendamento" className="text-primary hover:underline">
                          sistema online de agendamento
                        </a>{" "}
                        para confirmação instantânea.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contato;
