"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Heart } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/components/cart-context"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  description?: string
  rating?: number
  isPersonal?: boolean
  sellerId?: string
}

export default function ProductCard({ product }: { product: Product }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    alert(`${product.name} ajouté au panier!`)
  }

  return (
    <div className="bg-card rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
      {/* Réduction de la hauteur de l’image */}
      <div className="relative h-44 bg-muted overflow-hidden group flex items-center justify-center">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className={`${
            product.image?.includes('professional-electrician-tools-equipment') 
              ? 'max-w-full max-h-full object-contain' 
              : 'w-full h-full object-cover'
          } group-hover:scale-105 transition duration-300`}
          onError={(e) => {
            // Remplacer l'image par une image par défaut si elle ne charge pas
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder.svg";
          }}
        />
        {product.isPersonal && (
          <div className="absolute top-2 left-2 bg-accent text-accent-foreground text-xs px-2 py-1 rounded font-medium">
            Personnel
          </div>
        )}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-2 right-2 p-1.5 bg-background/80 rounded-full hover:bg-background transition"
        >
          <Heart
            size={18}
            fill={isFavorite ? "currentColor" : "none"}
            className={isFavorite ? "text-accent" : "text-foreground"}
          />
        </button>
      </div>

      {/* Paddings réduits */}
      <div className="p-3">
        <p className="text-xs text-muted-foreground mb-1">{product.category}</p>

        {/* Titre plus petit */}
        <h3 className="text-base font-semibold text-foreground mb-1">
          {product.name}
        </h3>

        {/* Prix & stock plus compacts */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-accent">
            {product.price.toLocaleString()} FCFA
          </span>
          <span className="text-xs text-muted-foreground">En stock</span>
        </div>

        {/* Boutons plus petits */}
        <div className="flex gap-2">
          <Button 
            onClick={handleAddToCart}
            className="flex-1 h-9 text-sm bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <ShoppingCart size={14} className="mr-1" />
            Ajouter
          </Button>

          <Link href={`/products/${product.id}`} className="flex-1">
            <Button variant="outline" className="w-full h-9 text-sm bg-transparent">
              Détails
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
