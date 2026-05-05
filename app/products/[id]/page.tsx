"use client"

import { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Heart, Star, ChevronLeft } from "lucide-react"

const PRODUCTS_DATA: Record<
  string,
  {
    id: string
    name: string
    price: number
    image: string
    category: string
    rating: number
    reviews: number
    stock: number
    description: string
    specs: string[]
  }
> = {
  "1": {
    id: "1",
    name: "Câble Électrique 2.5mm",
    price: 25000,
    image: "/electrical-cable-wire.jpg",
    category: "Câbles",
    rating: 4.5,
    reviews: 24,
    stock: 150,
    description:
      "Câble électrique professionnel 2.5mm idéal pour installations domestiques et commerciales légères. Conforme aux normes internationales.",
    specs: ["Section: 2.5mm²", "Isolation: PVC", "Tension: 450V", "Longueur: 100m par bobine", "Norme: CE"],
  },
  "2": {
    id: "2",
    name: "Boîte de Jonction",
    price: 8000,
    image: "/junction-box-electrical.jpg",
    category: "Boîtiers",
    rating: 4.2,
    reviews: 18,
    stock: 300,
    description:
      "Boîte de jonction robuste pour connexions électriques sécurisées. Parfaite pour tous types d'installations.",
    specs: ["Matériau: Polycarbonate", "Dimensions: 150x150x75mm", "Degré IP: IP65", "Résistant aux UV"],
  },
  "3": {
    id: "3",
    name: "Prise Murale 3P",
    price: 12000,
    image: "/electrical-outlet-socket.jpg",
    category: "Prises",
    rating: 4.8,
    reviews: 42,
    stock: 250,
    description: "Prise murale 3 pôles de haute qualité avec sécurité enfant intégrée.",
    specs: ["Type: 3 pôles", "Courant: 16A", "Tension: 250V", "Sécurité enfant: Oui"],
  },
  "4": {
    id: "4",
    name: "Disjoncteur 32A",
    price: 45000,
    image: "/circuit-breaker-electrical.jpg",
    category: "Protection",
    rating: 4.7,
    reviews: 35,
    stock: 80,
    description: "Disjoncteur 32A pour protection des circuits électriques. Norme DIN.",
    specs: ["Calibre: 32A", "Courbe: C", "Norme: DIN", "Nombre de pôles: 1"],
  },
  "5": {
    id: "5",
    name: "Interrupteur Simple",
    price: 5000,
    image: "/light-switch-electrical.jpg",
    category: "Interrupteurs",
    rating: 4.3,
    reviews: 28,
    stock: 500,
    description: "Interrupteur simple pratique et fiable pour usage résidentiel et commercial.",
    specs: ["Type: Unipolaire", "Courant: 10A", "Tension: 250V", "Marque: Premium"],
  },
  "6": {
    id: "6",
    name: "Ampoule LED 12W",
    price: 15000,
    image: "/led-light-bulb.jpg",
    category: "Éclairage",
    rating: 4.6,
    reviews: 52,
    stock: 400,
    description: "Ampoule LED économe en énergie avec longue durée de vie.",
    specs: ["Puissance: 12W", "Luminosité: 1000lm", "Température: 6500K", "Durée de vie: 25000h"],
  },
}

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const product = PRODUCTS_DATA[params.id]
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
          <p className="text-center text-muted-foreground">Produit non trouvé</p>
          <div className="text-center mt-4">
            <Link href="/products">
              <Button>Retour aux produits</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link href="/products" className="flex items-center gap-1 text-accent hover:text-accent/80 transition">
            <ChevronLeft size={16} />
            Retour aux produits
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-card rounded-lg overflow-hidden h-96">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-4">
              <span className="text-sm text-accent font-semibold uppercase">{product.category}</span>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2">{product.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-1">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                      className="text-accent"
                    />
                  ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.reviews} avis)</span>
            </div>

            {/* Price */}
            <div className="mb-6 p-4 bg-card rounded-lg border border-border">
              <p className="text-4xl font-bold text-accent">{product.price.toLocaleString()} FCFA</p>
              <p className="text-sm text-muted-foreground mt-2">Prix unitaire</p>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              <p className={`text-sm font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
                {product.stock > 0 ? `${product.stock} en stock` : "Rupture de stock"}
              </p>
            </div>

            {/* Description */}
            <p className="text-muted-foreground mb-6">{product.description}</p>

            {/* Specifications */}
            <div className="mb-8">
              <h3 className="font-semibold mb-3">Caractéristiques</h3>
              <ul className="space-y-2">
                {product.specs.map((spec, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity and Actions */}
            <div className="flex gap-4 mb-6">
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-muted transition"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="w-16 text-center border-l border-r border-border bg-background outline-none"
                />
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:bg-muted transition">
                  +
                </button>
              </div>

              <Button
                disabled={product.stock === 0}
                size="lg"
                className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <ShoppingCart size={18} className="mr-2" />
                Ajouter au panier
              </Button>

              <Button onClick={() => setIsFavorite(!isFavorite)} variant="outline" size="lg" className="bg-transparent">
                <Heart
                  size={18}
                  fill={isFavorite ? "currentColor" : "none"}
                  className={isFavorite ? "text-accent" : ""}
                />
              </Button>
            </div>

            {/* Additional Info */}
            <div className="border-t border-border pt-6">
              <div className="space-y-3 text-sm">
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Livraison:</span>
                  <span className="font-semibold">24-48h dans la région</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Garantie:</span>
                  <span className="font-semibold">12 mois</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted-foreground">Retour:</span>
                  <span className="font-semibold">30 jours</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
