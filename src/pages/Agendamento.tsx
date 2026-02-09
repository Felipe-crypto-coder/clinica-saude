import { useState } from "react";
import { Layout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format, addDays, isBefore, startOfDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Stethoscope,
  CheckCircle,
  Phone,
  Mail,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const doctors = [
  { id: "1", name: "Dr. Carlos Eduardo Silva", specialty: "Clínico Geral" },
  { id: "2", name: "Dra. Ana Paula Santos", specialty: "Clínico Geral" },
  { id: "3", name: "Dr. Roberto Mendes", specialty: "Clínico Geral" },
];

const timeSlots = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30",
];

const Agendamento = () => {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cpf: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsConfirmed(true);

    toast({
      title: "Consulta agendada com sucesso!",
      description: "Você receberá uma confirmação por e-mail em breve.",
    });
  };

  const selectedDoctorData = doctors.find((d) => d.id === selectedDoctor);

  const disabledDays = (date: Date) => {
    const today = startOfDay(new Date());
    const maxDate = addDays(today, 30);
    return (
      isBefore(date, today) ||
      date > maxDate ||
      date.getDay() === 0 
    );
  };

  if (isConfirmed) {
    return (
      <Layout>
        <section className="min-h-[80vh] flex items-center py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <Card className="max-w-2xl mx-auto shadow-xl border-0">
              <CardContent className="p-8 md:p-12 text-center space-y-6">
                <div className="w-20 h-20 mx-auto rounded-full gradient-primary flex items-center justify-center animate-scale-in">
                  <CheckCircle className="h-10 w-10 text-primary-foreground" />
                </div>
                
                <div className="space-y-2">
                  <h1 className="font-display text-3xl font-bold text-gradient">
                    Consulta Confirmada!
                  </h1>
                  <p className="text-muted-foreground">
                    Sua consulta foi agendada com sucesso.
                  </p>
                </div>

                <Card className="bg-muted/50 border-0">
                  <CardContent className="p-6 space-y-4 text-left">
                    <div className="flex items-center gap-3">
                      <Stethoscope className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Médico</p>
                        <p className="font-semibold">{selectedDoctorData?.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CalendarIcon className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Data</p>
                        <p className="font-semibold">
                          {selectedDate && format(selectedDate, "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Horário</p>
                        <p className="font-semibold">{selectedTime}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <User className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Paciente</p>
                        <p className="font-semibold">{formData.name}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <p className="text-sm text-muted-foreground">
                  Um e-mail de confirmação foi enviado para <strong>{formData.email}</strong>
                </p>

                <Button
                  onClick={() => {
                    setIsConfirmed(false);
                    setStep(1);
                    setSelectedDoctor("");
                    setSelectedDate(undefined);
                    setSelectedTime("");
                    setFormData({ name: "", email: "", phone: "", cpf: "" });
                  }}
                  variant="outline"
                  className="gap-2"
                >
                  Agendar outra consulta
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <CalendarIcon className="h-4 w-4" />
              Agendamento Online
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              Agende sua <span className="text-gradient">Consulta</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Escolha o médico, data e horário. Confirmação instantânea!
            </p>
          </div>
        </div>
      </section>

     
      <section className="py-8">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      step >= s
                        ? "gradient-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`h-1 w-16 md:w-32 mx-2 rounded-full transition-all ${
                        step > s ? "gradient-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-sm">
              <span className={step >= 1 ? "text-primary font-medium" : "text-muted-foreground"}>
                Médico
              </span>
              <span className={step >= 2 ? "text-primary font-medium" : "text-muted-foreground"}>
                Data e Hora
              </span>
              <span className={step >= 3 ? "text-primary font-medium" : "text-muted-foreground"}>
                Seus Dados
              </span>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-8 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
           
            {step === 1 && (
              <Card className="shadow-card border-0 animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Stethoscope className="h-5 w-5 text-primary" />
                    Escolha o Médico
                  </CardTitle>
                  <CardDescription>
                    Selecione o profissional para sua consulta
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {doctors.map((doctor) => (
                    <Card
                      key={doctor.id}
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        selectedDoctor === doctor.id
                          ? "ring-2 ring-primary shadow-lg"
                          : "hover:border-primary/50"
                      }`}
                      onClick={() => setSelectedDoctor(doctor.id)}
                    >
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
                          <Stethoscope className="h-7 w-7 text-primary-foreground" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold">{doctor.name}</p>
                          <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                        </div>
                        {selectedDoctor === doctor.id && (
                          <CheckCircle className="h-6 w-6 text-primary" />
                        )}
                      </CardContent>
                    </Card>
                  ))}

                  <Button
                    onClick={() => setStep(2)}
                    disabled={!selectedDoctor}
                    className="w-full gap-2 gradient-primary border-0 mt-6"
                  >
                    Continuar
                  </Button>
                </CardContent>
              </Card>
            )}

            
            {step === 2 && (
              <Card className="shadow-card border-0 animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="h-5 w-5 text-primary" />
                    Escolha a Data e Horário
                  </CardTitle>
                  <CardDescription>
                    Consulta com {selectedDoctorData?.name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <Label className="mb-3 block">Data da Consulta</Label>
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={disabledDays}
                        locale={ptBR}
                        className="rounded-lg border shadow-sm"
                      />
                    </div>

                    <div>
                      <Label className="mb-3 block">Horários Disponíveis</Label>
                      {selectedDate ? (
                        <div className="grid grid-cols-3 gap-2">
                          {timeSlots.map((time) => (
                            <Button
                              key={time}
                              variant={selectedTime === time ? "default" : "outline"}
                              className={selectedTime === time ? "gradient-primary border-0" : ""}
                              onClick={() => setSelectedTime(time)}
                            >
                              {time}
                            </Button>
                          ))}
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center text-muted-foreground">
                          Selecione uma data primeiro
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                      Voltar
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      disabled={!selectedDate || !selectedTime}
                      className="flex-1 gap-2 gradient-primary border-0"
                    >
                      Continuar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            
            {step === 3 && (
              <Card className="shadow-card border-0 animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Seus Dados
                  </CardTitle>
                  <CardDescription>
                    Preencha suas informações para confirmar a consulta
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    <Card className="bg-muted/50 border-0">
                      <CardContent className="p-4">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <Stethoscope className="h-5 w-5 text-primary mx-auto mb-1" />
                            <p className="text-xs text-muted-foreground">Médico</p>
                            <p className="text-sm font-medium">{selectedDoctorData?.name.split(" ").slice(0, 2).join(" ")}</p>
                          </div>
                          <div>
                            <CalendarIcon className="h-5 w-5 text-primary mx-auto mb-1" />
                            <p className="text-xs text-muted-foreground">Data</p>
                            <p className="text-sm font-medium">
                              {selectedDate && format(selectedDate, "dd/MM/yyyy")}
                            </p>
                          </div>
                          <div>
                            <Clock className="h-5 w-5 text-primary mx-auto mb-1" />
                            <p className="text-xs text-muted-foreground">Horário</p>
                            <p className="text-sm font-medium">{selectedTime}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nome Completo</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="name"
                            name="name"
                            placeholder="Seu nome completo"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="cpf">CPF</Label>
                        <Input
                          id="cpf"
                          name="cpf"
                          placeholder="000.000.000-00"
                          value={formData.cpf}
                          onChange={handleInputChange}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">E-mail</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="seu@email.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefone/WhatsApp</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="phone"
                            name="phone"
                            placeholder="(11) 99999-9999"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setStep(2)}
                        className="flex-1"
                      >
                        Voltar
                      </Button>
                      <Button
                        type="submit"
                        disabled={isSubmitting || !formData.name || !formData.email || !formData.phone || !formData.cpf}
                        className="flex-1 gap-2 gradient-primary border-0"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="animate-spin">⏳</span>
                            Agendando...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="h-4 w-4" />
                            Confirmar Consulta
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Agendamento;
