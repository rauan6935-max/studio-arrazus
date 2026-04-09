"use client"

import { useState, useMemo } from "react"
import { Calendar, Clock, User, Phone, CheckCircle, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Service {
  name: string
  price: string
}

interface Professional {
  id: string
  name: string
  services: Service[]
}

const professionalsData: Professional[] = [
  {
    id: "rafaela-lash",
    name: "Rafaela Lash",
    services: [
      { name: "Cílios sem manutenção", price: "R$ 200" },
      { name: "Cílios com manutenção", price: "R$ 150" },
      { name: "Manutenção", price: "R$ 50" },
    ],
  },
  {
    id: "rafaela-esteticista",
    name: "Rafaela Esteticista",
    services: [
      { name: "Design de sobrancelhas", price: "R$ 35" },
      { name: "Micropigmentação de sobrancelha", price: "R$ 500" },
      { name: "Limpeza de pele", price: "R$ 180" },
      { name: "Microagulhamento", price: "R$ 150" },
      { name: "Micropigmentação labial", price: "R$ 500" },
      { name: "Fios de colágeno (3 sessões)", price: "R$ 750" },
      { name: "BB Glow (3 sessões)", price: "R$ 750" },
      { name: "Hidragloss Lips", price: "R$ 250" },
    ],
  },
  {
    id: "ruan",
    name: "Ruan",
    services: [
      { name: "Escova", price: "R$ 50" },
      { name: "Progressiva", price: "a partir de R$ 150" },
      { name: "Corte de cabelo", price: "R$ 80" },
      { name: "Tintura", price: "R$ 90" },
      { name: "Mechas", price: "a partir de R$ 220" },
      { name: "Botox capilar", price: "R$ 90" },
    ],
  },
  {
    id: "josiane",
    name: "Josiane",
    services: [
      { name: "Unhas gel modelo F1", price: "R$ 180" },
      { name: "Manutenção gel modelo F1", price: "Consultar" },
    ],
  },
  {
    id: "djesilyn",
    name: "Djesilyn",
    services: [
      { name: "Manicure", price: "Consultar" },
      { name: "Pedicure", price: "Consultar" },
      { name: "Manicure e Pedicure", price: "Consultar" },
    ],
  },
]

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00",
]

export function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    professional: "",
    date: "",
    time: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const selectedProfessional = useMemo(() => {
    return professionalsData.find(p => p.id === formData.professional)
  }, [formData.professional])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsLoading(false)
    setIsSubmitted(true)
  }

  const handleInputChange = (field: string, value: string) => {
    if (field === "professional") {
      // Reset service when professional changes
      setFormData(prev => ({ ...prev, [field]: value, service: "" }))
    } else {
      setFormData(prev => ({ ...prev, [field]: value }))
    }
  }

  const getServiceDisplay = () => {
    if (!selectedProfessional || !formData.service) return formData.service
    const service = selectedProfessional.services.find(s => s.name === formData.service)
    return service ? `${service.name} - ${service.price}` : formData.service
  }

  const getProfessionalName = () => {
    const prof = professionalsData.find(p => p.id === formData.professional)
    return prof?.name || formData.professional
  }

  if (isSubmitted) {
    return (
      <section id="agendamento" className="py-20 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-primary/20 border border-primary">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-light text-foreground mb-4">
              Agendamento Confirmado!
            </h2>
            <p className="text-foreground/60 mb-8">
              Obrigado, <span className="text-primary">{formData.name}</span>! Seu horário foi reservado com sucesso.
              <br />
              Entraremos em contato pelo número {formData.phone} para confirmar.
            </p>
            <div className="bg-background/50 border border-border/30 rounded-lg p-6 mb-8">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-left">
                  <span className="text-foreground/50">Serviço:</span>
                  <p className="text-foreground">{getServiceDisplay()}</p>
                </div>
                <div className="text-left">
                  <span className="text-foreground/50">Profissional:</span>
                  <p className="text-foreground">{getProfessionalName()}</p>
                </div>
                <div className="text-left">
                  <span className="text-foreground/50">Data:</span>
                  <p className="text-foreground">{new Date(formData.date).toLocaleDateString('pt-BR')}</p>
                </div>
                <div className="text-left">
                  <span className="text-foreground/50">Horário:</span>
                  <p className="text-foreground">{formData.time}</p>
                </div>
              </div>
            </div>
            <Button
              onClick={() => {
                setIsSubmitted(false)
                setFormData({ name: "", phone: "", service: "", professional: "", date: "", time: "" })
              }}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Fazer Novo Agendamento
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="agendamento" className="py-20 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-primary" />
            <h2 className="text-3xl md:text-4xl font-light tracking-wider text-foreground">
              AGENDE SEU HORÁRIO
            </h2>
            <div className="w-12 h-[1px] bg-primary" />
          </div>
          <p className="text-foreground/60 tracking-wide max-w-lg mx-auto">
            RESERVE SEU MOMENTO DE BELEZA E TRANSFORMAÇÃO
          </p>
        </div>

        {/* Booking Form */}
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="bg-background/50 border border-border/30 rounded-lg p-8">
              {/* Personal Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground/80 flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Nome Completo
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                    className="bg-card border-border/50 focus:border-primary text-foreground placeholder:text-foreground/40"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground/80 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    Telefone / WhatsApp
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(00) 00000-0000"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    required
                    className="bg-card border-border/50 focus:border-primary text-foreground placeholder:text-foreground/40"
                  />
                </div>
              </div>

              {/* Professional Selection First */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <Label className="text-foreground/80 flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Profissional
                  </Label>
                  <Select 
                    value={formData.professional}
                    onValueChange={(value) => handleInputChange("professional", value)}
                  >
                    <SelectTrigger className="bg-card border-border/50 focus:border-primary text-foreground">
                      <SelectValue placeholder="Selecione o profissional" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border/50">
                      {professionalsData.map((professional) => (
                        <SelectItem 
                          key={professional.id} 
                          value={professional.id} 
                          className="text-foreground hover:bg-primary/10"
                        >
                          {professional.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground/80 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    Serviço
                  </Label>
                  <Select 
                    value={formData.service}
                    onValueChange={(value) => handleInputChange("service", value)}
                    disabled={!formData.professional}
                  >
                    <SelectTrigger className="bg-card border-border/50 focus:border-primary text-foreground disabled:opacity-50">
                      <SelectValue placeholder={formData.professional ? "Selecione o serviço" : "Selecione um profissional primeiro"} />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border/50">
                      {selectedProfessional?.services.map((service) => (
                        <SelectItem 
                          key={service.name} 
                          value={service.name} 
                          className="text-foreground hover:bg-primary/10"
                        >
                          <span className="flex items-center justify-between gap-4">
                            <span>{service.name}</span>
                            <span className="text-primary text-sm">{service.price}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-foreground/80 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Data
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="bg-card border-border/50 focus:border-primary text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground/80 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    Horário
                  </Label>
                  <Select onValueChange={(value) => handleInputChange("time", value)}>
                    <SelectTrigger className="bg-card border-border/50 focus:border-primary text-foreground">
                      <SelectValue placeholder="Selecione o horário" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border/50 max-h-60">
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time} className="text-foreground hover:bg-primary/10">
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <Button
                type="submit"
                disabled={isLoading || !formData.name || !formData.phone || !formData.professional || !formData.service || !formData.date || !formData.time}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-sm tracking-wider disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin mr-2">&#9711;</span>
                    PROCESSANDO...
                  </>
                ) : (
                  "CONFIRMAR AGENDAMENTO"
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
