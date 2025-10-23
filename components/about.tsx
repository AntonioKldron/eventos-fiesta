"use client"

import { Sparkles, Heart, Star, Zap } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Creatividad",
    description: "Diseños únicos y personalizados para cada evento",
  },
  {
    icon: Heart,
    title: "Pasión",
    description: "Amamos lo que hacemos y se nota en cada detalle",
  },
  {
    icon: Star,
    title: "Calidad",
    description: "Solo trabajamos con los mejores proveedores",
  },
  {
    icon: Zap,
    title: "Rapidez",
    description: "Respuesta inmediata y organización eficiente",
  },
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            ¿Quiénes Somos?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Somos expertos en crear experiencias memorables. Con años de experiencia en la organización de eventos,
            transformamos tus sueños en realidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative bg-card p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-in fade-in slide-in-from-bottom"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 animate-float">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-card-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
