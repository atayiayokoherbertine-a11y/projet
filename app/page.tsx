"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import HeroSection from "@/components/hero-section"
import ProductCard from "@/components/product-card"

interface Product {
  id: string
  name: string
  price: number
  imageUrl?: string
  category: string
  description?: string
  image?: string
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      if (response.ok) {
        const data = await response.json()
        console.log('Products fetched:', data)
        
        // Get products array from response
        let productsArray = Array.isArray(data) ? data : (data.data || [])
        
        // Limit to 6 featured products
        setProducts(productsArray.slice(0, 6))
        setError(null)
      } else {
        setError("Erreur lors du chargement des produits")
        setProducts([])
      }
    } catch (err) {
      console.error('Fetch error:', err)
      setError(err instanceof Error ? err.message : "Une erreur est survenue")
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        <HeroSection />

        {/* Featured Products Section */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Produits Populaires</h2>
              <p className="text-muted-foreground text-lg">
                Découvrez notre sélection de fournitures électriques de qualité
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
              </div>
            ) : error ? (
              <div className="bg-red-100 border border-red-300 text-red-800 p-4 rounded-lg text-center mb-6">
                {error}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">Aucun produit disponible pour le moment</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={{
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.imageUrl || product.image || "/placeholder.svg",
                      category: product.category,
                    }} 
                  />
                ))}
              </div>
            )}

            <div className="text-center mt-12">
              <Link href="/products">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Voir tous les produits
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Pourquoi choisir Smart Electro?</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent-foreground">✓</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Qualité Garantie</h3>
                <p className="text-muted-foreground">Tous nos produits sont certifiés et testés</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent-foreground">📦</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Livraison Rapide</h3>
                <p className="text-muted-foreground">Livraison dans toute la région en 24-48h</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent-foreground">💰</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Prix Compétitifs</h3>
                <p className="text-muted-foreground">Les meilleurs prix du marché avec qualité</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
