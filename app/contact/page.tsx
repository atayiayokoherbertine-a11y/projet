"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    message: ""
  })
  const [isLoading, setIsLoading] = useState(false)

  const phoneNumber = "92074068" // Numéro WhatsApp

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.nom || !formData.email || !formData.message) {
      alert("Veuillez remplir les champs obligatoires")
      return
    }

    setIsLoading(true)

    // Créer le message formaté
    const messageBody = `Bonjour,

Je vous contacte via le formulaire de contact de Smart Electro.

*Informations vous concernant:*
• Nom: ${formData.nom}
• Email: ${formData.email}
${formData.telephone ? `• Téléphone: ${formData.telephone}` : ""}

*Message:*
${formData.message}

---
Merci de nous avoir contactés.`

    // Créer l'URL WhatsApp
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageBody)}`
    
    // Ouvrir WhatsApp
    window.open(whatsappUrl, '_blank')
    
    // Réinitialiser le formulaire
    setFormData({
      nom: "",
      email: "",
      telephone: "",
      message: ""
    })
    
    setIsLoading(false)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Contactez-nous</h1>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Vous avez une question ? Nous sommes là pour vous aider.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Envoyer un message</h2>

              <form className="space-y-5" onSubmit={handleSendMessage}>
                <div>
                  <label className="block mb-1 text-sm font-medium">Nom complet</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    className="w-full p-3 border rounded-lg bg-card"
                    placeholder="Votre nom"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-3 border rounded-lg bg-card"
                    placeholder="exemple@mail.com"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium">Téléphone</label>
                  <input
                    type="text"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    className="w-full p-3 border rounded-lg bg-card"
                    placeholder="+228 00 00 00 00"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full p-3 border rounded-lg bg-card resize-none"
                    placeholder="Décrivez votre demande"
                    required
                  ></textarea>
                </div>

                <Button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50"
                >
                  {isLoading ? "Envoi en cours..." : "📱 Envoyer le message via WhatsApp"}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Contacter-nous du service</h2>
                  
                <p className="text-muted-foreground">Vous pouvez nous joindre via :</p>

                {/* Person */}
                <div className="mt-4 mb-4">
                  <p className="text-lg font-semibold">👨‍🔧 KUDONU Yao Gautier</p>
                  <p className="text-muted-foreground">Électrotechnicien</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-lg font-medium mb-2">📞 Téléphones :</p>
                    <div className="ml-6 space-y-1">
                      <p className="text-muted-foreground">(+228) 92 80 72 05</p>
                      <p className="text-muted-foreground">(+228) 79 75 84 75</p>
                      <p className="text-muted-foreground">(+228) 92 74 79 94</p>
                      <p className="text-muted-foreground">(+228) 99 92 17 86</p>
                    </div>
                  </div>
                  
                  <p className="text-lg">
                    📍 <strong>Localisation :</strong> Aného / Lomé – TOGO
                  </p>
                  
                  <p className="text-lg">
                    ✉️ <strong>Email :</strong> smartelectro@gmail.com
                  </p>
                </div>

                {/* Le logo WhatsApp flottant s'affichera automatiquement sur cette page */}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
