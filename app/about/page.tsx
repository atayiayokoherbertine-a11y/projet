"use client"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold text-foreground mb-4">À propos de nous</h1>
              <p className="text-xl text-muted-foreground">
                Découvrez la passion et l'engagement qui font Smart Electro
              </p>
            </div>
          </div>
        </section>

        {/* Who Are We Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <Image
                  src="/electrical-cable-wire.jpg"
                  alt="Image"
                  width={800}
                  height={500}
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-6">Qui sommes-nous ?</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  Smart Electro est une équipe passionnée dédiée à fournir des produits 
                  électroniques fiables et accessibles. Nous réunissons expertise produit, 
                  logistique optimisée et support client attentif pour offrir la meilleure 
                  expérience d'achat possible.
                </p>
                <p className="text-lg text-muted-foreground">
                  Fondée par des passionnés de technologie, nous croyons que la qualité 
                  et la transparence doivent être à la portée de tous.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">🌟 Notre Mission</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-background p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-accent">Rendre accessible</h3>
                <p className="text-muted-foreground">
                  Proposer des produits électroniques de qualité à des prix justes, 
                  accessibles à tous nos clients.
                </p>
              </div>
              <div className="bg-background p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-accent">Garantir la qualité</h3>
                <p className="text-muted-foreground">
                  Chaque produit est sélectionné, testé et certifié pour garantir 
                  votre satisfaction et votre sécurité.
                </p>
              </div>
              <div className="bg-background p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-accent">Innover ensemble</h3>
                <p className="text-muted-foreground">
                  Nous écoutons vos besoins et innovons constamment pour vous offrir 
                  les meilleures solutions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12">Nos Valeurs</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent-foreground">✓</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Qualité</h3>
                <p className="text-muted-foreground">
                  Tous nos produits sont certifiés et testés pour votre sécurité
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent-foreground">💡</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Transparence</h3>
                <p className="text-muted-foreground">
                  Prix clairs, livraison transparente, aucune surprise
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent-foreground">🤝</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Service Client</h3>
                <p className="text-muted-foreground">
                  Support réactif et humain, toujours à votre écoute
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section removed as requested */}
      </main>

      <Footer />
    </div>
  )
}

