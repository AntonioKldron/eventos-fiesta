"use client"

import { useState } from "react"
import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import PackageModal from "@/components/package-modal"

const packages = [
  {
    id: "basico",
    name: "Paquete Básico",
    price: "$299",
    description: "Perfecto para fiestas pequeñas e íntimas",
    features: [
      { name: "Decoración básica", included: true },
      { name: "Música (DJ 4 horas)", included: true },
      { name: "Mesero (1 persona)", included: true },
      { name: "Fotografía básica", included: true },
      { name: "Pastel personalizado", included: false },
      { name: "Barra de bebidas", included: false },
      { name: "Animación infantil", included: false },
    ],
    color: "from-primary to-primary/80",
  },
  {
    id: "premium",
    name: "Paquete Premium",
    price: "$599",
    description: "La opción más popular para eventos especiales",
    features: [
      { name: "Decoración premium", included: true },
      { name: "Música (DJ 6 horas)", included: true },
      { name: "Meseros (2 personas)", included: true },
      { name: "Fotografía profesional", included: true },
      { name: "Pastel personalizado", included: true },
      { name: "Barra de bebidas", included: true },
      { name: "Animación infantil", included: false },
    ],
    color: "from-secondary to-secondary/80",
    popular: true,
  },
  {
    id: "vip",
    name: "Paquete VIP",
    price: "$999",
    description: "La experiencia completa y lujosa",
    features: [
      { name: "Decoración de lujo", included: true },
      { name: "Música (DJ + Banda 8 horas)", included: true },
      { name: "Meseros (4 personas)", included: true },
      { name: "Fotografía y video profesional", included: true },
      { name: "Pastel de diseñador", included: true },
      { name: "Barra libre premium", included: true },
      { name: "Animación completa", included: true },
    ],
    color: "from-accent to-accent/80",
  },
]

export default function Packages() {
  const [selectedPackage, setSelectedPackage] = useState<(typeof packages)[0] | null>(null)

  return (
    <section id="paquetes" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Nuestros Paquetes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Elige el paquete perfecto para tu evento y personalízalo a tu gusto
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card
              key={pkg.id}
              className={`relative overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-in fade-in slide-in-from-bottom ${
                pkg.popular ? "border-primary border-2" : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold animate-bounce-slow">
                  Más Popular
                </div>
              )}
              <div className={`h-2 bg-gradient-to-r ${pkg.color}`} />
              <CardHeader>
                <CardTitle className="text-3xl flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                  {pkg.name}
                </CardTitle>
                <CardDescription className="text-lg">{pkg.description}</CardDescription>
                <div className="text-4xl font-bold text-primary mt-4">{pkg.price}</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          feature.included ? "text-primary" : "text-muted-foreground/30"
                        }`}
                      />
                      <span className={feature.included ? "text-foreground" : "text-muted-foreground/50"}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full bg-gradient-to-r ${pkg.color} hover:opacity-90 transition-opacity`}
                  size="lg"
                  onClick={() => setSelectedPackage(pkg)}
                >
                  Personalizar Paquete
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {selectedPackage && <PackageModal package={selectedPackage} onClose={() => setSelectedPackage(null)} />}
    </section>
  )
}
