import React from 'react'
import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import {
  Wrench,
  Zap,
  Settings,
  Phone,
  MapPin,
  User,
  Lightbulb,
  Shield,
  Antenna,
  Droplets,
  Sun,
  Plug
} from "lucide-react"

export default function ServicePage() {
  const services = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Étude",
      description: "Études techniques et conception de systèmes électriques"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Installation",
      description: "Installation complète de systèmes électriques"
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Maintenance",
      description: "Maintenance préventive et corrective"
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Dépannage",
      description: "Intervention rapide en cas de panne"
    },
    {
      icon: <Plug className="w-8 h-8" />,
      title: "Distribution électrique",
      description: "Installation et gestion des réseaux électriques"
    },
    {
      icon: <Sun className="w-8 h-8" />,
      title: "Panneaux solaires",
      description: "Installation de systèmes photovoltaïques"
    },
    {
      icon: <Antenna className="w-8 h-8" />,
      title: "Montage d'antennes paraboliques",
      description: "Installation d'antennes satellite"
    },
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "Plomberie générale",
      description: "Services de plomberie complets"
    }
  ]

  const contacts = [
    "(+228) 92 80 72 05",
    "(+228) 79 75 84 75",
    "(+228) 92 74 79 94",
    "(+228) 99 92 17 86"
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-foreground mb-4">SMART ELECTRO</h1>
              <h2 className="text-2xl text-muted-foreground mb-4">Électricité Bâtiment & Industriel</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Votre partenaire de confiance pour tous vos besoins en électricité et plomberie
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">Nos Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <div key={index} className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border">
                  <div className="text-accent mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        
            
      </main>

      <Footer />
    </div>
  )
}