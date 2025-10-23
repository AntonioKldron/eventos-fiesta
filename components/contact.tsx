"use client"

import { MessageCircle, Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Respuesta inmediata",
    action: "Chatear ahora",
    link: "https://wa.me/",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Phone,
    title: "Teléfono",
    description: "+52 123 456 7890",
    action: "Llamar",
    link: "tel:+521234567890",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Mail,
    title: "Email",
    description: "info@fiestaevents.com",
    action: "Enviar email",
    link: "mailto:info@fiestaevents.com",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: MapPin,
    title: "Ubicación",
    description: "Ciudad de México",
    action: "Ver mapa",
    link: "#",
    color: "from-red-500 to-red-600",
  },
]

export default function Contact() {
  return (
    <section id="contacto" className="py-20 bg-gradient-to-b from-muted to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            ¡Contáctanos!
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Estamos listos para hacer realidad el evento de tus sueños
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-in fade-in slide-in-from-bottom"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${method.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 animate-float`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-card-foreground">{method.title}</h3>
                  <p className="text-muted-foreground mb-4">{method.description}</p>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                    onClick={() => window.open(method.link, "_blank")}
                  >
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white text-lg px-8 py-6 animate-bounce-slow"
            onClick={() => window.open("https://wa.me/", "_blank")}
          >
            <MessageCircle className="w-6 h-6 mr-2" />
            Cotiza por WhatsApp Ahora
          </Button>
        </div>
      </div>
    </section>
  )
}
