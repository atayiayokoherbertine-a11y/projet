"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="md:w-1/2">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Fournitures Électriques Professionnelles
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/90 mb-6">
              Smart Electro vous propose une large gamme de produits électriques de qualité pour tous vos besoins
              professionnels. Livraison rapide dans toute la région.
            </p>
            <div className="flex gap-3">
              <Link href="/products">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary">
                  Voir les produits
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                >
                  Nous contacter
                </Button>
              </Link>
            </div>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <img
              src="/professional-electrician-tools-equipment.jpg"
              alt="Fournitures électriques"
              className="w-3/4 max-w-sm rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
