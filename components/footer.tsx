"use client"

import { Facebook, Instagram, Twitter, Youtube, Heart, Sparkles } from "lucide-react"

const socialLinks = [
  { icon: Facebook, link: "#", color: "hover:text-blue-500" },
  { icon: Instagram, link: "#", color: "hover:text-pink-500" },
  { icon: Twitter, link: "#", color: "hover:text-sky-500" },
  { icon: Youtube, link: "#", color: "hover:text-red-500" },
]

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-card to-muted border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4 animate-pulse-glow">
              <Sparkles className="w-8 h-8 text-primary animate-spin-slow" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Fiesta Events
              </span>
            </div>
            <p className="text-muted-foreground">Creando momentos inolvidables desde 2020</p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="text-lg font-bold mb-4 text-foreground">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block transform duration-200"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("nosotros")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block transform duration-200"
                >
                  Nosotros
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("paquetes")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block transform duration-200"
                >
                  Paquetes
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block transform duration-200"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-bold mb-4 text-foreground">Síguenos</h3>
            <div className="flex gap-4 justify-center md:justify-end">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-muted rounded-full flex items-center justify-center ${social.color} transition-all duration-300 hover:scale-110 hover:-translate-y-1 animate-float`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
            <span>© 2025 Fiesta Events. Todos los derechos reservados.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Hecho con <Heart className="w-4 h-4 text-red-500 animate-pulse" /> para ti
            </span>
          </p>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent animate-pulse" />
    </footer>
  )
}
