"use client"

import { useState } from "react"
import { X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface PackageModalProps {
  package: {
    id: string
    name: string
    price: string
    features: { name: string; included: boolean }[]
  }
  onClose: () => void
}

export default function PackageModal({ package: pkg, onClose }: PackageModalProps) {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(
    pkg.features.filter((f) => f.included).map((f) => f.name),
  )
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [date, setDate] = useState("")
  const [guests, setGuests] = useState("")
  const [notes, setNotes] = useState("")

  const toggleFeature = (featureName: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(featureName) ? prev.filter((f) => f !== featureName) : [...prev, featureName],
    )
  }

  const sendToWhatsApp = () => {
    const message = `
¡Hola! Me interesa el *${pkg.name}* (${pkg.price})

*Mis datos:*
- Nombre: ${name}
- Teléfono: ${phone}
- Fecha del evento: ${date}
- Número de invitados: ${guests}

*Servicios seleccionados:*
${selectedFeatures.map((f) => `✓ ${f}`).join("\n")}

${notes ? `*Notas adicionales:*\n${notes}` : ""}
    `.trim()

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const isFormValid = name && phone && date && guests && selectedFeatures.length > 0

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-card rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-card-foreground">Personaliza tu {pkg.name}</h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-card-foreground">Información Personal</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Nombre completo *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="phone">Teléfono *</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+52 123 456 7890"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="date">Fecha del evento *</Label>
                <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1" />
              </div>
              <div>
                <Label htmlFor="guests">Número de invitados *</Label>
                <Input
                  id="guests"
                  type="number"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  placeholder="50"
                  className="mt-1"
                />
              </div>
            </div>
          </div>

          {/* Features Selection */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-card-foreground">Selecciona los servicios que deseas</h4>
            <div className="space-y-3">
              {pkg.features.map((feature) => (
                <div key={feature.name} className="flex items-center space-x-2">
                  <Checkbox
                    id={feature.name}
                    checked={selectedFeatures.includes(feature.name)}
                    onCheckedChange={() => toggleFeature(feature.name)}
                  />
                  <Label htmlFor={feature.name} className="text-sm font-normal cursor-pointer">
                    {feature.name}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notas adicionales (opcional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Cuéntanos más sobre tu evento..."
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button
              onClick={sendToWhatsApp}
              disabled={!isFormValid}
              className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary"
            >
              <Send className="w-4 h-4 mr-2" />
              Enviar por WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
